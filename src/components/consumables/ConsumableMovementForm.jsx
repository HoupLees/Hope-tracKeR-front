// src/components/consumables/ConsumableMovementForm.jsx
import React, { useState } from 'react'
import { api } from '../../services/api'

const ConsumableMovementForm = ({ consumable, type, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    quantity: 1,
    to_user: '',
    to_department: '',
    reason: '',
    supplier: '',
    invoice_number: ''
  })
  
  const [errors, setErrors] = useState({})

  const isIssue = type === 'issue'
  const title = isIssue ? '📤 Выдача расходного материала' : '📥 Приход расходного материала'

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.quantity || formData.quantity <= 0) {
      newErrors.quantity = 'Укажите корректное количество'
    }
    
    if (isIssue && formData.quantity > consumable.quantity) {
      newErrors.quantity = `Недостаточно на складе. Доступно: ${consumable.quantity} ${consumable.unit}`
    }
    
    if (isIssue && !formData.to_user.trim()) {
      newErrors.to_user = 'Укажите получателя'
    }
    
    if (!isIssue && !formData.supplier.trim()) {
      newErrors.supplier = 'Укажите поставщика'
    }
    
    if (!formData.reason.trim()) {
      newErrors.reason = 'Укажите причину'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    const movementData = {
      consumable_id: consumable.id,
      type: type,
      quantity: parseInt(formData.quantity),
      date: new Date().toISOString().split('T')[0],
      reason: formData.reason,
      created_by: 1
    }
    
    if (isIssue) {
      movementData.to_user = formData.to_user
      movementData.to_department = formData.to_department
    } else {
      movementData.supplier = formData.supplier
      movementData.invoice_number = formData.invoice_number
    }
    
    api.createConsumableMovement(movementData)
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
        maxWidth: '550px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2>{title}</h2>
          <button onClick={onClose} style={{ fontSize: '24px', cursor: 'pointer', background: 'none', border: 'none' }}>×</button>
        </div>

        <div style={{ marginBottom: '20px', padding: '12px', background: '#f5f5f5', borderRadius: '8px' }}>
          <div><strong>Расходник:</strong> {consumable.name}</div>
          <div><strong>Бренд:</strong> {consumable.brand || '-'}</div>
          <div><strong>Категория:</strong> {consumable.category}</div>
          <div><strong>Состояние:</strong> {consumable.condition === 'new' ? '🆕 Новое' : '♻️ Б/У'}</div>
          <div><strong>Доступно:</strong> <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1890ff' }}>{consumable.quantity} {consumable.unit}</span></div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Количество <span style={{ color: 'red' }}>*</span>
              </label>
              <input
                type="number"
                min="1"
                max={isIssue ? consumable.quantity : undefined}
                value={formData.quantity}
                onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) || 0 }))}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: `1px solid ${errors.quantity ? '#ff4d4f' : '#d9d9d9'}`,
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
              {errors.quantity && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.quantity}</div>}
            </div>

            {isIssue ? (
              <>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                    Получатель <span style={{ color: 'red' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.to_user}
                    onChange={(e) => setFormData(prev => ({ ...prev, to_user: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '8px',
                      border: `1px solid ${errors.to_user ? '#ff4d4f' : '#d9d9d9'}`,
                      borderRadius: '4px',
                      fontSize: '14px'
                    }}
                    placeholder="ФИО сотрудника"
                  />
                  {errors.to_user && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.to_user}</div>}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Отдел</label>
                  <input
                    type="text"
                    value={formData.to_department}
                    onChange={(e) => setFormData(prev => ({ ...prev, to_department: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '8px',
                      border: '1px solid #d9d9d9',
                      borderRadius: '4px',
                      fontSize: '14px'
                    }}
                    placeholder="Например: IT отдел, Бухгалтерия"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                    Поставщик <span style={{ color: 'red' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.supplier}
                    onChange={(e) => setFormData(prev => ({ ...prev, supplier: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '8px',
                      border: `1px solid ${errors.supplier ? '#ff4d4f' : '#d9d9d9'}`,
                      borderRadius: '4px',
                      fontSize: '14px'
                    }}
                    placeholder="Наименование поставщика"
                  />
                  {errors.supplier && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.supplier}</div>}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Номер накладной</label>
                  <input
                    type="text"
                    value={formData.invoice_number}
                    onChange={(e) => setFormData(prev => ({ ...prev, invoice_number: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '8px',
                      border: '1px solid #d9d9d9',
                      borderRadius: '4px',
                      fontSize: '14px'
                    }}
                    placeholder="№ счета/накладной"
                  />
                </div>
              </>
            )}

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Причина <span style={{ color: 'red' }}>*</span>
              </label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
                rows="3"
                style={{
                  width: '100%',
                  padding: '8px',
                  border: `1px solid ${errors.reason ? '#ff4d4f' : '#d9d9d9'}`,
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontFamily: 'inherit'
                }}
                placeholder={isIssue ? "Укажите цель выдачи" : "Укажите причину оприходования"}
              />
              {errors.reason && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.reason}</div>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #e8e8e8' }}>
            <button type="button" onClick={onClose} className="btn" style={{ background: '#f5f5f5' }}>
              Отмена
            </button>
            <button type="submit" className="btn btn-primary">
              {isIssue ? 'Выдать' : 'Оприходовать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ConsumableMovementForm