// src/components/cartridges/CartridgeForm.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../../services/api'
import AddressTree from '../address/AddressTree'

const CartridgeForm = ({ cartridge, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    model_id: '',
    serial_number: '',
    status: 'filled',
    quantity: 0,
    min_quantity: 0,
    location_address_id: '',
    description: '',
    added_date: new Date().toISOString().split('T')[0]
  })
  
  const [models, setModels] = useState([])
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    loadData()
    if (cartridge) {
      setFormData({
        model_id: cartridge.model_id,
        serial_number: cartridge.serial_number || '',
        status: cartridge.status,
        quantity: cartridge.quantity,
        min_quantity: cartridge.min_quantity,
        location_address_id: cartridge.location_address_id,
        description: cartridge.description || '',
        added_date: cartridge.added_date
      })
      if (cartridge.location_address_id) {
        const addr = api.getById('ADDRESSES', cartridge.location_address_id)
        setSelectedAddress(addr)
      }
    }
  }, [cartridge])

  const loadData = () => {
    setModels(api.getAll('CARTRIDGE_MODELS'))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.model_id) {
      newErrors.model_id = 'Выберите модель'
    }
    
    if (formData.quantity < 0) {
      newErrors.quantity = 'Количество не может быть отрицательным'
    }
    
    if (formData.min_quantity < 0) {
      newErrors.min_quantity = 'Минимальный остаток не может быть отрицательным'
    }
    
    if (!formData.location_address_id) {
      newErrors.location_address_id = 'Выберите местоположение'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    const dataToSave = {
      model_id: parseInt(formData.model_id),
      serial_number: formData.serial_number,
      status: formData.status,
      quantity: parseInt(formData.quantity),
      min_quantity: parseInt(formData.min_quantity),
      location_address_id: parseInt(formData.location_address_id),
      description: formData.description,
      added_date: formData.added_date,
      last_updated: new Date().toISOString().split('T')[0]
    }
    
    if (cartridge) {
      api.update('CARTRIDGES', cartridge.id, dataToSave)
    } else {
      api.create('CARTRIDGES', dataToSave)
    }
    
    onSuccess()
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
        maxWidth: '700px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2>{cartridge ? '✏️ Редактирование картриджа' : '➕ Добавление картриджа'}</h2>
          <button onClick={onClose} style={{ fontSize: '24px', cursor: 'pointer', background: 'none', border: 'none' }}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Модель <span style={{ color: 'red' }}>*</span>
              </label>
              <select
                value={formData.model_id}
                onChange={(e) => setFormData(prev => ({ ...prev, model_id: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: `1px solid ${errors.model_id ? '#ff4d4f' : '#d9d9d9'}`,
                  borderRadius: '4px'
                }}
              >
                <option value="">Выберите модель</option>
                {models.map(model => (
                  <option key={model.id} value={model.id}>
                    {model.name} ({model.brand}) - {model.compatible_printers}
                  </option>
                ))}
              </select>
              {errors.model_id && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.model_id}</div>}
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Серийный номер</label>
              <input
                type="text"
                value={formData.serial_number}
                onChange={(e) => setFormData(prev => ({ ...prev, serial_number: e.target.value }))}
                style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
                placeholder="Серийный номер картриджа"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Состояние</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
                >
                  <option value="filled">🟢 Заполненный</option>
                  <option value="empty">⚪ Пустой</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Количество</label>
                <input
                  type="number"
                  min="0"
                  value={formData.quantity}
                  onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) || 0 }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.quantity ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Мин. остаток</label>
                <input
                  type="number"
                  min="0"
                  value={formData.min_quantity}
                  onChange={(e) => setFormData(prev => ({ ...prev, min_quantity: parseInt(e.target.value) || 0 }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.min_quantity ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px'
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Местоположение <span style={{ color: 'red' }}>*</span>
              </label>
              <div style={{ 
                border: `1px solid ${errors.location_address_id ? '#ff4d4f' : '#d9d9d9'}`,
                borderRadius: '8px',
                padding: '8px'
              }}>
                <AddressTree 
                  onSelectAddress={(addr) => {
                    setSelectedAddress(addr)
                    setFormData(prev => ({ ...prev, location_address_id: addr.id }))
                    if (errors.location_address_id) {
                      setErrors(prev => ({ ...prev, location_address_id: '' }))
                    }
                  }}
                  selectedAddressId={formData.location_address_id}
                />
              </div>
              {errors.location_address_id && (
                <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.location_address_id}</div>
              )}
              {selectedAddress && !errors.location_address_id && (
                <div style={{ 
                  marginTop: '12px', 
                  padding: '8px', 
                  background: '#e6f7ff', 
                  borderRadius: '4px',
                  fontSize: '14px'
                }}>
                  ✅ Выбрано: {selectedAddress.branch} / Корпус {selectedAddress.building} / 
                  Этаж {selectedAddress.floor} / Кабинет {selectedAddress.room}
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Описание</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows="3"
                style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
                placeholder="Дополнительная информация о картридже"
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #e8e8e8' }}>
            <button type="button" onClick={onClose} className="btn" style={{ background: '#f5f5f5' }}>
              Отмена
            </button>
            <button type="submit" className="btn btn-primary">
              {cartridge ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CartridgeForm