// src/components/equipment/AddEquipmentForm.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../../services/api'
import AddressTree from '../address/AddressTree'
import QuickAddSelect from './QuickAddSelect'

const AddEquipmentForm = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    serial_id: '',
    name: '',
    status: 'in_stock',
    added_date: new Date().toISOString().split('T')[0],
    address_id: '',
    category_id: '',
    brand_id: ''
  })
  
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [attributes, setAttributes] = useState([])
  const [errors, setErrors] = useState({})

  useEffect(() => {
    loadSelectData()
  }, [])

  const loadSelectData = () => {
    setCategories(api.getAll('CATEGORIES'))
    setBrands(api.getAll('BRANDS'))
  }

  // Функция для обновления данных после быстрого добавления
  const refreshSelectData = () => {
    loadSelectData()
  }

  const addAttribute = () => {
    setAttributes([...attributes, { name: '', value: '', id: Date.now() }])
  }

  const removeAttribute = (id) => {
    setAttributes(attributes.filter(attr => attr.id !== id))
  }

  const updateAttribute = (id, field, value) => {
    setAttributes(attributes.map(attr => 
      attr.id === id ? { ...attr, [field]: value } : attr
    ))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.serial_id.trim()) {
      newErrors.serial_id = 'Серийный номер обязателен'
    } else {
      // Проверка уникальности серийного номера
      const existingItems = api.getAll('ITEMS')
      if (existingItems.some(item => item.serial_id === formData.serial_id)) {
        newErrors.serial_id = 'Техника с таким серийным номером уже существует'
      }
    }
    
    if (!formData.name.trim()) {
      newErrors.name = 'Наименование обязательно'
    }
    
    if (!formData.category_id) {
      newErrors.category_id = 'Выберите категорию'
    }
    
    if (!formData.brand_id) {
      newErrors.brand_id = 'Выберите бренд'
    }
    
    if (!formData.address_id) {
      newErrors.address_id = 'Выберите местоположение'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    // Создаём технику
    const newItem = api.create('ITEMS', {
      serial_id: formData.serial_id,
      name: formData.name,
      status: formData.status,
      added_date: formData.added_date,
      address_id: parseInt(formData.address_id),
      category_id: parseInt(formData.category_id),
      brand_id: parseInt(formData.brand_id)
    })
    
    // Добавляем атрибуты
    attributes.forEach(attr => {
      if (attr.name.trim() && attr.value.trim()) {
        api.create('ITEM_ATTRIBUTES', {
          item_id: newItem.id,
          name: attr.name,
          value: attr.value
        })
      }
    })
    
    onSuccess()
    onClose()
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
        maxWidth: '800px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2>➕ Добавление новой техники</h2>
          <button onClick={onClose} style={{ fontSize: '24px', cursor: 'pointer', background: 'none', border: 'none' }}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Основная информация */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
              Основная информация
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Серийный номер <span style={{ color: 'red' }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.serial_id}
                  onChange={(e) => setFormData(prev => ({ ...prev, serial_id: e.target.value.toUpperCase() }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.serial_id ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                  placeholder="Например: LEN-T14-001"
                />
                {errors.serial_id && (
                  <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>
                    {errors.serial_id}
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Наименование <span style={{ color: 'red' }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.name ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                  placeholder="Например: ThinkPad T14 Gen 2"
                />
                {errors.name && (
                  <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>
                    {errors.name}
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Категория <span style={{ color: 'red' }}>*</span>
                </label>
                <QuickAddSelect
                  type="category"
                  value={formData.category_id}
                  onChange={(val) => {
                    setFormData(prev => ({ ...prev, category_id: val }))
                    if (errors.category_id) {
                      setErrors(prev => ({ ...prev, category_id: '' }))
                    }
                  }}
                  onRefresh={refreshSelectData}
                />
                {errors.category_id && (
                  <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>
                    {errors.category_id}
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Бренд <span style={{ color: 'red' }}>*</span>
                </label>
                <QuickAddSelect
                  type="brand"
                  value={formData.brand_id}
                  onChange={(val) => {
                    setFormData(prev => ({ ...prev, brand_id: val }))
                    if (errors.brand_id) {
                      setErrors(prev => ({ ...prev, brand_id: '' }))
                    }
                  }}
                  onRefresh={refreshSelectData}
                />
                {errors.brand_id && (
                  <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>
                    {errors.brand_id}
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Статус
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #d9d9d9',
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                >
                  <option value="in_stock">На складе</option>
                  <option value="in_use">В использовании</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Дата добавления
                </label>
                <input
                  type="date"
                  value={formData.added_date}
                  onChange={(e) => setFormData(prev => ({ ...prev, added_date: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #d9d9d9',
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Выбор адреса */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
              📍 Местоположение <span style={{ color: 'red' }}>*</span>
            </h3>
            <div style={{ 
              border: `1px solid ${errors.address_id ? '#ff4d4f' : '#d9d9d9'}`,
              borderRadius: '8px',
              padding: '8px'
            }}>
              <AddressTree 
                onSelectAddress={(addr) => {
                  setSelectedAddress(addr)
                  setFormData(prev => ({ ...prev, address_id: addr.id }))
                  if (errors.address_id) {
                    setErrors(prev => ({ ...prev, address_id: '' }))
                  }
                }}
                selectedAddressId={formData.address_id}
              />
            </div>
            {errors.address_id && (
              <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '8px' }}>
                {errors.address_id}
              </div>
            )}
            {selectedAddress && !errors.address_id && (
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

          {/* Дополнительные атрибуты */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
                🔧 Дополнительные характеристики
              </h3>
              <button 
                type="button"
                onClick={addAttribute}
                className="btn btn-primary"
                style={{ padding: '4px 12px', fontSize: '12px' }}
              >
                + Добавить характеристику
              </button>
            </div>
            
            {attributes.length === 0 && (
              <div style={{ 
                textAlign: 'center', 
                padding: '20px', 
                background: '#f5f5f5', 
                borderRadius: '4px',
                color: '#999'
              }}>
                Нет дополнительных характеристик. Нажмите кнопку "Добавить характеристику"
              </div>
            )}
            
            {attributes.map((attr) => (
              <div key={attr.id} style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr auto', 
                gap: '12px', 
                marginBottom: '12px',
                alignItems: 'center'
              }}>
                <input
                  type="text"
                  placeholder="Название (например: Процессор)"
                  value={attr.name}
                  onChange={(e) => updateAttribute(attr.id, 'name', e.target.value)}
                  style={{
                    padding: '8px',
                    border: '1px solid #d9d9d9',
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="text"
                  placeholder="Значение (например: Intel Core i7)"
                  value={attr.value}
                  onChange={(e) => updateAttribute(attr.id, 'value', e.target.value)}
                  style={{
                    padding: '8px',
                    border: '1px solid #d9d9d9',
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                />
                <button
                  type="button"
                  onClick={() => removeAttribute(attr.id)}
                  style={{
                    background: '#ff4d4f',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Удалить
                </button>
              </div>
            ))}
          </div>

          {/* Кнопки действий */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid #e8e8e8' }}>
            <button type="button" onClick={onClose} className="btn" style={{ background: '#f5f5f5' }}>
              Отмена
            </button>
            <button type="submit" className="btn btn-primary">
              Добавить технику
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddEquipmentForm