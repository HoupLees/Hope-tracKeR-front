// src/components/equipment/QuickAddSelect.jsx
import React, { useState } from 'react'
import { api } from '../../services/api'

const QuickAddSelect = ({ type, value, onChange, onRefresh }) => {
  const [showAddForm, setShowAddForm] = useState(false)
  const [newName, setNewName] = useState('')

  const handleAdd = () => {
    if (newName.trim()) {
      api.create(type === 'category' ? 'CATEGORIES' : 'BRANDS', { name: newName })
      setNewName('')
      setShowAddForm(false)
      if (onRefresh) onRefresh()
    }
  }

  const items = api.getAll(type === 'category' ? 'CATEGORIES' : 'BRANDS')

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            flex: 1,
            padding: '8px',
            border: '1px solid #d9d9d9',
            borderRadius: '4px',
            fontSize: '14px'
          }}
        >
          <option value="">Выберите {type === 'category' ? 'категорию' : 'бренд'}</option>
          {items.map(item => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          style={{
            padding: '8px 12px',
            background: '#52c41a',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          +
        </button>
      </div>

      {showAddForm && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'white',
          border: '1px solid #d9d9d9',
          borderRadius: '4px',
          padding: '12px',
          marginTop: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          zIndex: 10
        }}>
          <input
            type="text"
            placeholder={`Название ${type === 'category' ? 'категории' : 'бренда'}`}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              marginBottom: '8px'
            }}
          />
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              style={{ padding: '4px 8px', background: '#f5f5f5', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Отмена
            </button>
            <button
              type="button"
              onClick={handleAdd}
              style={{ padding: '4px 8px', background: '#1890ff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Добавить
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default QuickAddSelect