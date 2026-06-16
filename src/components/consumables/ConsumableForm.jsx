// src/components/consumables/ConsumableForm.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../../services/api'
import AddressTree from '../address/AddressTree'

const ConsumableForm = ({ consumable, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category_id: '',
    condition: 'new',
    quantity: 0,
    min_quantity: 0,
    unit: 'шт',
    location_address_id: '',
    description: '',
    added_date: new Date().toISOString().split('T')[0]
  })
  
  const [categories, setCategories] = useState([])
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    loadData()
    if (consumable) {
      setFormData({
        name: consumable.name,
        brand: consumable.brand || '',
        category_id: consumable.category_id,
        condition: consumable.condition,
        quantity: consumable.quantity,
        min_quantity: consumable.min_quantity,
        unit: consumable.unit,
        location_address_id: consumable.location_address_id,
        description: consumable.description || '',
        added_date: consumable.added_date
      })
      if (consumable.location_address_id) {
        const addr = api.getById('ADDRESSES', consumable.location_address_id)
        setSelectedAddress(addr)
      }
    }
  }, [consumable])

  const loadData = () => {
    setCategories(api.getAll('CONSUMABLE_CATEGORIES'))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Наименование обязательно'
    }
    
    if (!formData.category_id) {
      newErrors.category_id = 'Выберите категорию'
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
      name: formData.name,
      brand: formData.brand,
      category_id: parseInt(formData.category_id),
      condition: formData.condition,
      quantity: parseInt(formData.quantity),
      min_quantity: parseInt(formData.min_quantity),
      unit: formData.unit,
      location_address_id: parseInt(formData.location_address_id),
      description: formData.description,
      added_date: formData.added_date,
      last_updated: new Date().toISOString().split('T')[0]
    }
    
    if (consumable) {
      api.update('CONSUMABLES', consumable.id, dataToSave)
    } else {
      api.create('CONSUMABLES', dataToSave)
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
          <h2>{consumable ? '✏️ Редактирование расходника' : '➕ Добавление расходного материала'}</h2>
          <button onClick={onClose} style={{ fontSize: '24px', cursor: 'pointer', background: 'none', border: 'none' }}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gap: '16px' }}>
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
                  borderRadius: '4px'
                }}
              />
              {errors.name && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.name}</div>}
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Бренд</label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Категория <span style={{ color: 'red' }}>*</span>
                </label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData(prev => ({ ...prev, category_id: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.category_id ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px'
                  }}
                >
                  <option value="">Выберите категорию</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                {errors.category_id && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.category_id}</div>}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Состояние</label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData(prev => ({ ...prev, condition: e.target.value }))}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
                >
                  <option value="new">🆕 Новое</option>
                  <option value="used">♻️ Б/У</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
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

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Ед. измерения</label>
                <select
                  value={formData.unit}
                  onChange={(e) => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
                >
                  <option value="шт">шт</option>
                  <option value="уп">уп</option>
                  <option value="компл">компл</option>
                  <option value="м">м</option>
                  <option value="кг">кг</option>
                </select>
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
                placeholder="Дополнительная информация о расходнике"
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #e8e8e8' }}>
            <button type="button" onClick={onClose} className="btn" style={{ background: '#f5f5f5' }}>
              Отмена
            </button>
            <button type="submit" className="btn btn-primary">
              {consumable ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ConsumableForm