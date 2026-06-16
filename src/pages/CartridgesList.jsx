// src/pages/CartridgesList.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../services/api'
import CartridgeForm from '../components/cartridges/CartridgeForm'
import CartridgeMovementForm from '../components/cartridges/CartridgeMovementForm'
import CartridgeHistory from '../components/cartridges/CartridgeHistory'

const CartridgesList = () => {
  const [cartridges, setCartridges] = useState([])
  const [models, setModels] = useState([])
  const [addresses, setAddresses] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [showMovementForm, setShowMovementForm] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [selectedCartridge, setSelectedCartridge] = useState(null)
  const [selectedForHistory, setSelectedForHistory] = useState(null)
  const [movementType, setMovementType] = useState('issue')
  const [filter, setFilter] = useState({ model: '', status: '', search: '', lowStock: false })
  const [editingCartridge, setEditingCartridge] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const allCartridges = api.getCartridgesWithDetails()
    const allModels = api.getAll('CARTRIDGE_MODELS')
    const allAddresses = api.getAll('ADDRESSES')
    
    setCartridges(allCartridges)
    setModels(allModels)
    setAddresses(allAddresses)
  }

  const handleMovement = (cartridge, type) => {
    setSelectedCartridge(cartridge)
    setMovementType(type)
    setShowMovementForm(true)
  }

  const handleEdit = (cartridge) => {
    setEditingCartridge(cartridge)
    setShowAddForm(true)
  }

  const handleShowHistory = (cartridge) => {
    setSelectedForHistory(cartridge)
    setShowHistory(true)
  }

  const filteredCartridges = cartridges.filter(c => {
    if (filter.model && c.model_id !== parseInt(filter.model)) return false
    if (filter.status && c.status !== filter.status) return false
    if (filter.lowStock && !c.isLowStock) return false
    if (filter.search) {
      const searchLower = filter.search.toLowerCase()
      return c.model?.name?.toLowerCase().includes(searchLower) || 
             c.serial_number?.toLowerCase().includes(searchLower) ||
             c.model?.brand?.toLowerCase().includes(searchLower)
    }
    return true
  })

  const getStockStatus = (cartridge) => {
    if (cartridge.quantity === 0) {
      return { text: '❌ Нет в наличии', color: '#ff4d4f', bg: '#fff2f0' }
    } else if (cartridge.isLowStock) {
      return { text: '⚠️ Малый остаток', color: '#faad14', bg: '#fff7e6' }
    } else {
      return { text: '✅ В наличии', color: '#52c41a', bg: '#f6ffed' }
    }
  }

  const totalQuantity = filteredCartridges.reduce((sum, c) => sum + c.quantity, 0)
  const lowStockCount = filteredCartridges.filter(c => c.isLowStock).length
  const emptyCount = filteredCartridges.filter(c => c.status === 'empty').length
  const filledCount = filteredCartridges.filter(c => c.status === 'filled').length

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1>🖨️ Картриджи</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            setEditingCartridge(null)
            setShowAddForm(true)
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          ➕ Добавить картридж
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
            {filteredCartridges.length}
          </div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Общее количество</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}>
            {totalQuantity}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>штук</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Заполненных</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}>
            {filledCount}
          </div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Пустых</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff4d4f' }}>
            {emptyCount}
          </div>
        </div>
      </div>

      {/* Фильтры */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Модель</label>
            <select
              value={filter.model}
              onChange={(e) => setFilter(prev => ({ ...prev, model: e.target.value }))}
              style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
            >
              <option value="">Все модели</option>
              {models.map(model => (
                <option key={model.id} value={model.id}>{model.name} ({model.brand})</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Состояние</label>
            <select
              value={filter.status}
              onChange={(e) => setFilter(prev => ({ ...prev, status: e.target.value }))}
              style={{ width: '100%', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
            >
              <option value="">Все</option>
              <option value="filled">Заполненные</option>
              <option value="empty">Пустые</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Поиск</label>
            <input
              type="text"
              placeholder="Модель, серийный номер..."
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

      {/* Таблица картриджей */}
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e8e8e8', textAlign: 'left' }}>
                <th style={{ padding: '12px' }}>Модель</th>
                <th style={{ padding: '12px' }}>Бренд</th>
                <th style={{ padding: '12px' }}>Серийный номер</th>
                <th style={{ padding: '12px' }}>Состояние</th>
                <th style={{ padding: '12px' }}>Количество</th>
                <th style={{ padding: '12px' }}>Мин. остаток</th>
                <th style={{ padding: '12px' }}>Статус</th>
                <th style={{ padding: '12px' }}>Местоположение</th>
                <th style={{ padding: '12px' }}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredCartridges.map(cartridge => {
                const stockStatus = getStockStatus(cartridge)
                return (
                  <tr key={cartridge.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px' }}>
                      <div>
                        <strong>{cartridge.model?.name}</strong>
                        {cartridge.description && (
                          <div style={{ fontSize: '12px', color: '#666' }}>{cartridge.description}</div>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>{cartridge.model?.brand}</td>
                    <td style={{ padding: '12px' }}>{cartridge.serial_number || '-'}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: cartridge.status === 'filled' ? '#f6ffed' : '#fff2f0',
                        color: cartridge.status === 'filled' ? '#52c41a' : '#ff4d4f',
                        fontSize: '12px'
                      }}>
                        {cartridge.status === 'filled' ? '🟢 Заполненный' : '⚪ Пустой'}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontSize: '18px', fontWeight: 'bold', color: cartridge.quantity === 0 ? '#ff4d4f' : '#1890ff' }}>
                        {cartridge.quantity} шт
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>{cartridge.min_quantity} шт</td>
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
                      {cartridge.location ? 
                        `${cartridge.location.branch} / ${cartridge.location.room}` : 
                        '-'
                      }
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button
                          className="btn"
                          style={{ background: '#52c41a', color: 'white', fontSize: '12px', padding: '4px 8px' }}
                          onClick={() => handleMovement(cartridge, 'issue')}
                        >
                          Выдать
                        </button>
                        <button
                          className="btn"
                          style={{ background: '#1890ff', color: 'white', fontSize: '12px', padding: '4px 8px' }}
                          onClick={() => handleMovement(cartridge, 'receipt')}
                        >
                          Приход
                        </button>
                        <button
                          className="btn"
                          style={{ background: '#faad14', color: 'white', fontSize: '12px', padding: '4px 8px' }}
                          onClick={() => handleEdit(cartridge)}
                        >
                          Ред.
                        </button>
                        <button
                          className="btn"
                          style={{ background: '#fa8c16', color: 'white', fontSize: '12px', padding: '4px 8px' }}
                          onClick={() => handleShowHistory(cartridge)}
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
          
          {filteredCartridges.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              Нет данных о картриджах
            </div>
          )}
        </div>
      </div>

      {/* Модальные окна */}
      {showAddForm && (
        <CartridgeForm
          cartridge={editingCartridge}
          onClose={() => {
            setShowAddForm(false)
            setEditingCartridge(null)
          }}
          onSuccess={() => {
            loadData()
            setShowAddForm(false)
            setEditingCartridge(null)
          }}
        />
      )}

      {showMovementForm && selectedCartridge && (
        <CartridgeMovementForm
          cartridge={selectedCartridge}
          type={movementType}
          onClose={() => {
            setShowMovementForm(false)
            setSelectedCartridge(null)
          }}
          onSuccess={() => {
            loadData()
            setShowMovementForm(false)
            setSelectedCartridge(null)
          }}
        />
      )}

      {showHistory && selectedForHistory && (
        <CartridgeHistory
          cartridge={selectedForHistory}
          onClose={() => {
            setShowHistory(false)
            setSelectedForHistory(null)
          }}
        />
      )}
    </div>
  )
}

export default CartridgesList