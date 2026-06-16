// src/components/movement/MovementForm.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../../services/api'
import AddressTree from '../address/AddressTree'

const MovementForm = ({ item: presetItem, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    item_id: '',
    from_address_id: '',
    to_address_id: '',
    reason: '',
    movement_type: 'internal'
  })
  
  const [items, setItems] = useState([])
  const [selectedItem, setSelectedItem] = useState(null)
  const [selectedFromAddress, setSelectedFromAddress] = useState(null)
  const [selectedToAddress, setSelectedToAddress] = useState(null)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    loadData()
    if (presetItem) {
      setSelectedItem(presetItem)
      setFormData(prev => ({
        ...prev,
        item_id: presetItem.id,
        from_address_id: presetItem.address_id
      }))
      const fromAddr = api.getById('ADDRESSES', presetItem.address_id)
      setSelectedFromAddress(fromAddr)
    }
  }, [presetItem])

  const loadData = () => {
    const allItems = api.getItemsWithDetails()
    // Можно перемещать технику не в ремонте
    const availableItems = allItems.filter(item => item.status !== 'in_repair')
    setItems(availableItems)
  }

  const handleItemSelect = (itemId) => {
    const item = items.find(i => i.id === parseInt(itemId))
    setSelectedItem(item)
    setFormData(prev => ({
      ...prev,
      item_id: itemId,
      from_address_id: item.address_id
    }))
    const fromAddr = api.getById('ADDRESSES', item.address_id)
    setSelectedFromAddress(fromAddr)
    setSelectedToAddress(null)
    
    if (errors.item_id) {
      setErrors(prev => ({ ...prev, item_id: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.item_id) {
      newErrors.item_id = 'Выберите технику для перемещения'
    }
    
    if (!formData.to_address_id) {
      newErrors.to_address_id = 'Выберите новое местоположение'
    }
    
    if (formData.to_address_id === formData.from_address_id) {
      newErrors.to_address_id = 'Новое местоположение не может совпадать с текущим'
    }
    
    if (!formData.reason.trim()) {
      newErrors.reason = 'Укажите причину перемещения'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    // Создаём запись о перемещении
    const movementData = {
      date: new Date().toISOString().split('T')[0],
      item_id: parseInt(formData.item_id),
      from_address_id: parseInt(formData.from_address_id),
      to_address_id: parseInt(formData.to_address_id),
      reason: formData.reason,
      movement_type: formData.movement_type,
      user_id: 1, // Временно, потом из контекста авторизации
      created_at: new Date().toISOString()
    }
    
    api.createMovement(movementData)
    onSuccess()
  }

  const getMovementTypeLabel = () => {
    const types = {
      internal: 'Внутреннее перемещение',
      issuance: 'Выдача сотруднику',
      return: 'Возврат на склад',
      write_off: 'Списание'
    }
    return types[formData.movement_type] || 'Перемещение'
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white',
        borderRadius: '8px',
        width: '90%',
        maxWidth: '900px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2>🔄 Перемещение техники</h2>
          <button onClick={onClose} style={{ fontSize: '24px', cursor: 'pointer', background: 'none', border: 'none' }}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Тип перемещения */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
              Тип перемещения
            </h3>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  value="internal"
                  checked={formData.movement_type === 'internal'}
                  onChange={(e) => setFormData(prev => ({ ...prev, movement_type: e.target.value }))}
                />
                Внутреннее перемещение
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  value="issuance"
                  checked={formData.movement_type === 'issuance'}
                  onChange={(e) => setFormData(prev => ({ ...prev, movement_type: e.target.value }))}
                />
                Выдача сотруднику
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  value="return"
                  checked={formData.movement_type === 'return'}
                  onChange={(e) => setFormData(prev => ({ ...prev, movement_type: e.target.value }))}
                />
                Возврат на склад
              </label>
            </div>
          </div>

          {/* Выбор техники */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
              Выберите технику
            </h3>
            {!presetItem && (
              <div>
                <select
                  value={formData.item_id}
                  onChange={(e) => handleItemSelect(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.item_id ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                >
                  <option value="">Выберите технику</option>
                  {items.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.serial_id} - {item.name} ({item.brand})
                    </option>
                  ))}
                </select>
                {errors.item_id && (
                  <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>
                    {errors.item_id}
                  </div>
                )}
              </div>
            )}
            
            {selectedItem && (
              <div style={{ 
                marginTop: '12px', 
                padding: '16px', 
                background: '#f5f5f5', 
                borderRadius: '8px' 
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '14px' }}>
                  <div><strong>Серийный номер:</strong> {selectedItem.serial_id}</div>
                  <div><strong>Наименование:</strong> {selectedItem.name}</div>
                  <div><strong>Категория:</strong> {selectedItem.category}</div>
                  <div><strong>Бренд:</strong> {selectedItem.brand}</div>
                  <div><strong>Текущий статус:</strong> 
                    <span style={{ 
                      marginLeft: '8px',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      background: selectedItem.status === 'in_use' ? '#e6f7ff' : '#f6ffed',
                      color: selectedItem.status === 'in_use' ? '#1890ff' : '#52c41a'
                    }}>
                      {selectedItem.status === 'in_use' ? 'В использовании' : 'На складе'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Местоположение */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
              📍 Местоположение
            </h3>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Текущее местоположение
              </label>
              <div style={{ 
                padding: '12px', 
                background: '#e6f7ff', 
                borderRadius: '8px',
                fontSize: '14px'
              }}>
                {selectedFromAddress ? 
                  `${selectedFromAddress.branch} / Корпус ${selectedFromAddress.building} / Этаж ${selectedFromAddress.floor} / Кабинет ${selectedFromAddress.room}` :
                  'Не выбрано'
                }
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Новое местоположение <span style={{ color: 'red' }}>*</span>
              </label>
              <div style={{ 
                border: `1px solid ${errors.to_address_id ? '#ff4d4f' : '#d9d9d9'}`,
                borderRadius: '8px',
                padding: '8px'
              }}>
                <AddressTree 
                  onSelectAddress={(addr) => {
                    setSelectedToAddress(addr)
                    setFormData(prev => ({ ...prev, to_address_id: addr.id }))
                    if (errors.to_address_id) {
                      setErrors(prev => ({ ...prev, to_address_id: '' }))
                    }
                  }}
                  selectedAddressId={formData.to_address_id}
                />
              </div>
              {errors.to_address_id && (
                <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>
                  {errors.to_address_id}
                </div>
              )}
              {selectedToAddress && !errors.to_address_id && (
                <div style={{ 
                  marginTop: '12px', 
                  padding: '8px', 
                  background: '#e6f7ff', 
                  borderRadius: '4px',
                  fontSize: '14px'
                }}>
                  ✅ Выбрано: {selectedToAddress.branch} / Корпус {selectedToAddress.building} / 
                  Этаж {selectedToAddress.floor} / Кабинет {selectedToAddress.room}
                </div>
              )}
            </div>
          </div>

          {/* Причина перемещения */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
              📝 Причина перемещения <span style={{ color: 'red' }}>*</span>
            </h3>
            <textarea
              value={formData.reason}
              onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
              rows="3"
              style={{
                width: '100%',
                padding: '12px',
                border: `1px solid ${errors.reason ? '#ff4d4f' : '#d9d9d9'}`,
                borderRadius: '4px',
                fontSize: '14px',
                fontFamily: 'inherit'
              }}
              placeholder="Укажите причину перемещения (например: 'Перевод в другой отдел', 'Выдача сотруднику Иванову' и т.д.)"
            />
            {errors.reason && (
              <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>
                {errors.reason}
              </div>
            )}
          </div>

          {/* Кнопки */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid #e8e8e8' }}>
            <button type="button" onClick={onClose} className="btn" style={{ background: '#f5f5f5' }}>
              Отмена
            </button>
            <button type="submit" className="btn btn-primary">
              Выполнить перемещение
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MovementForm