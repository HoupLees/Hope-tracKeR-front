// src/pages/ConsumablesList.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../services/api'
import ConsumableForm from '../components/consumables/ConsumableForm'
import ConsumableMovementForm from '../components/consumables/ConsumableMovementForm'
import ConsumableHistory from '../components/consumables/ConsumableHistory'

const ConsumablesList = () => {
  const [consumables, setConsumables] = useState([])
  const [categories, setCategories] = useState([])
  const [addresses, setAddresses] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [showMovementForm, setShowMovementForm] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [selectedConsumable, setSelectedConsumable] = useState(null)
  const [selectedForHistory, setSelectedForHistory] = useState(null)
  const [movementType, setMovementType] = useState('issue')
  const [filter, setFilter] = useState({ category: '', condition: '', search: '', lowStock: false })
  const [editingConsumable, setEditingConsumable] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const allConsumables = api.getConsumablesWithDetails()
    const allCategories = api.getAll('CONSUMABLE_CATEGORIES')
    const allAddresses = api.getAll('ADDRESSES')
    
    setConsumables(allConsumables)
    setCategories(allCategories)
    setAddresses(allAddresses)
  }

  const handleMovement = (consumable, type) => {
    setSelectedConsumable(consumable)
    setMovementType(type)
    setShowMovementForm(true)
  }

  const handleEdit = (consumable) => {
    setEditingConsumable(consumable)
    setShowAddForm(true)
  }

  const handleShowHistory = (consumable) => {
    setSelectedForHistory(consumable)
    setShowHistory(true)
  }

  const filteredConsumables = consumables.filter(c => {
    if (filter.category && c.category_id !== parseInt(filter.category)) return false
    if (filter.condition && c.condition !== filter.condition) return false
    if (filter.lowStock && !c.isLowStock) return false
    if (filter.search) {
      const searchLower = filter.search.toLowerCase()
      return c.name.toLowerCase().includes(searchLower) || 
             c.brand?.toLowerCase().includes(searchLower)
    }
    return true
  })

  const getConditionText = (condition) => {
    return condition === 'new' ? '🆕 Новое' : '♻️ Б/У'
  }

  const getConditionColor = (condition) => {
    return condition === 'new' ? '#52c41a' : '#faad14'
  }

  const getStockStatus = (consumable) => {
    if (consumable.quantity === 0) {
      return { text: '❌ Нет в наличии', color: '#ff4d4f', bg: '#fff2f0' }
    } else if (consumable.isLowStock) {
      return { text: '⚠️ Малый остаток', color: '#faad14', bg: '#fff7e6' }
    } else {
      return { text: '✅ В наличии', color: '#52c41a', bg: '#f6ffed' }
    }
  }

  const totalQuantity = filteredConsumables.reduce((sum, c) => sum + c.quantity, 0)
  const lowStockCount = filteredConsumables.filter(c => c.isLowStock).length
  const zeroStockCount = filteredConsumables.filter(c => c.quantity === 0).length

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1>🧴 Расходные материалы</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            setEditingConsumable(null)
            setShowAddForm(true)
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          ➕ Добавить расходник
        </button>
      </div>

      {/* Статистика */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '16px', 
        marginBottom: '20px' 
      }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Всего позиций</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1890ff' }}>
            {filteredConsumables.length}
          </div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Общее количество</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}>
            {totalQuantity}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>единиц</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Малый остаток</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#faad14' }}>
            {lowStockCount}
          </div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Нет в наличии</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff4d4f' }}>
            {zeroStockCount}
          </div>
        </div>
      </div>

      {/* Фильтры */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Категория</label>
            <select
              value={filter.category}
              onChange={(e) => setFilter(prev => ({ ...prev, category: e.target.value }))}
              style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
            >
              <option value="">Все категории</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Состояние</label>
            <select
              value={filter.condition}
              onChange={(e) => setFilter(prev => ({ ...prev, condition: e.target.value }))}
              style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
            >
              <option value="">Все</option>
              <option value="new">Новое</option>
              <option value="used">Б/У</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Поиск</label>
            <input
              type="text"
              placeholder="Название, бренд..."
              value={filter.search}
              onChange={(e) => setFilter(prev => ({ ...prev, search: e.target.value }))}
              style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={filter.lowStock}
                onChange={(e) => setFilter(prev => ({ ...prev, lowStock: e.target.checked }))}
              />
              <span>Показать только с малым остатком</span>
            </label>
          </div>
        </div>
      </div>

      {/* Таблица расходников */}
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e8e8e8', textAlign: 'left' }}>
                <th style={{ padding: '12px' }}>Наименование</th>
                <th style={{ padding: '12px' }}>Бренд</th>
                <th style={{ padding: '12px' }}>Категория</th>
                <th style={{ padding: '12px' }}>Состояние</th>
                <th style={{ padding: '12px' }}>Количество</th>
                <th style={{ padding: '12px' }}>Мин. остаток</th>
                <th style={{ padding: '12px' }}>Статус</th>
                <th style={{ padding: '12px' }}>Местоположение</th>
                <th style={{ padding: '12px' }}>Действия</th>
               </tr>
            </thead>
            <tbody>
              {filteredConsumables.map(consumable => {
                const stockStatus = getStockStatus(consumable)
                return (
                  <tr key={consumable.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px' }}>
                      <div>
                        <strong>{consumable.name}</strong>
                        {consumable.description && (
                          <div style={{ fontSize: '12px', color: '#666' }}>{consumable.description}</div>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>{consumable.brand || '-'}</td>
                    <td style={{ padding: '12px' }}>{consumable.category}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: `${getConditionColor(consumable.condition)}20`,
                        color: getConditionColor(consumable.condition),
                        fontSize: '12px'
                      }}>
                        {getConditionText(consumable.condition)}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontSize: '18px', fontWeight: 'bold', color: consumable.quantity === 0 ? '#ff4d4f' : '#1890ff' }}>
                        {consumable.quantity} {consumable.unit}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>{consumable.min_quantity} {consumable.unit}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: stockStatus.bg,
                        color: stockStatus.color,
                        fontSize: '12px'
                      }}>
                        {stockStatus.text}
                      </span>
                    </td>
                    <td style={{ padding: '12px', fontSize: '12px' }}>
                      {consumable.location ? 
                        `${consumable.location.branch} / ${consumable.location.room}` : 
                        '-'
                      }
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button
                          className="btn"
                          style={{ background: '#52c41a', color: 'white', fontSize: '12px', padding: '4px 8px' }}
                          onClick={() => handleMovement(consumable, 'issue')}
                        >
                          Выдать
                        </button>
                        <button
                          className="btn"
                          style={{ background: '#1890ff', color: 'white', fontSize: '12px', padding: '4px 8px' }}
                          onClick={() => handleMovement(consumable, 'receipt')}
                        >
                          Приход
                        </button>
                        <button
                          className="btn"
                          style={{ background: '#faad14', color: 'white', fontSize: '12px', padding: '4px 8px' }}
                          onClick={() => handleEdit(consumable)}
                        >
                          Ред.
                        </button>
                        <button
                          className="btn"
                          style={{ background: '#fa8c16', color: 'white', fontSize: '12px', padding: '4px 8px' }}
                          onClick={() => handleShowHistory(consumable)}
                        >
                          История
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          
          {filteredConsumables.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              Нет данных о расходных материалах
            </div>
          )}
        </div>
      </div>

      {/* Модальные окна */}
      {showAddForm && (
        <ConsumableForm
          consumable={editingConsumable}
          onClose={() => {
            setShowAddForm(false)
            setEditingConsumable(null)
          }}
          onSuccess={() => {
            loadData()
            setShowAddForm(false)
            setEditingConsumable(null)
          }}
        />
      )}

      {showMovementForm && selectedConsumable && (
        <ConsumableMovementForm
          consumable={selectedConsumable}
          type={movementType}
          onClose={() => {
            setShowMovementForm(false)
            setSelectedConsumable(null)
          }}
          onSuccess={() => {
            loadData()
            setShowMovementForm(false)
            setSelectedConsumable(null)
          }}
        />
      )}

      {showHistory && selectedForHistory && (
        <ConsumableHistory
          consumable={selectedForHistory}
          onClose={() => {
            setShowHistory(false)
            setSelectedForHistory(null)
          }}
        />
      )}
    </div>
  )
}

export default ConsumablesList