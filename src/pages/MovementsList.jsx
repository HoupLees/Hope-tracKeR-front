// src/pages/MovementsList.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../services/api'
import MovementForm from '../components/movement/MovementForm'

const MovementsList = () => {
  const [movements, setMovements] = useState([])
  const [items, setItems] = useState([])
  const [addresses, setAddresses] = useState([])
  const [showMovementForm, setShowMovementForm] = useState(false)
  const [filter, setFilter] = useState({ type: '', search: '', dateFrom: '', dateTo: '' })
  const [stats, setStats] = useState({
    total: 0,
    thisMonth: 0,
    byType: {}
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const allMovements = api.getAll('MOVEMENTS')
    const allItems = api.getItemsWithDetails()
    const allAddresses = api.getAll('ADDRESSES')
    
    // Обогащаем данные о перемещениях
    const enrichedMovements = allMovements.map(movement => ({
      ...movement,
      item: allItems.find(i => i.id === movement.item_id),
      from_address: allAddresses.find(a => a.id === movement.from_address_id),
      to_address: allAddresses.find(a => a.id === movement.to_address_id)
    })).sort((a, b) => new Date(b.date) - new Date(a.date))
    
    setMovements(enrichedMovements)
    setItems(allItems)
    setAddresses(allAddresses)
    
    // Статистика
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()
    
    const thisMonthMovements = enrichedMovements.filter(m => {
      const date = new Date(m.date)
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear
    })
    
    const byType = {}
    enrichedMovements.forEach(m => {
      byType[m.movement_type] = (byType[m.movement_type] || 0) + 1
    })
    
    setStats({
      total: enrichedMovements.length,
      thisMonth: thisMonthMovements.length,
      byType
    })
  }

  const filteredMovements = movements.filter(movement => {
    if (filter.type && movement.movement_type !== filter.type) return false
    if (filter.dateFrom && movement.date < filter.dateFrom) return false
    if (filter.dateTo && movement.date > filter.dateTo) return false
    if (filter.search) {
      const searchLower = filter.search.toLowerCase()
      return (
        movement.item?.serial_id?.toLowerCase().includes(searchLower) ||
        movement.item?.name?.toLowerCase().includes(searchLower) ||
        movement.reason?.toLowerCase().includes(searchLower)
      )
    }
    return true
  })

  const getMovementTypeText = (type) => {
    const types = {
      internal: '🔄 Внутреннее',
      issuance: '👤 Выдача',
      return: '📦 Возврат',
      write_off: '❌ Списание'
    }
    return types[type] || type
  }

  const getMovementTypeColor = (type) => {
    const colors = {
      internal: '#1890ff',
      issuance: '#52c41a',
      return: '#faad14',
      write_off: '#ff4d4f'
    }
    return colors[type] || '#999'
  }

  const formatAddress = (address) => {
    if (!address) return '-'
    return `${address.branch} / ${address.building} / ${address.floor} / ${address.room}`
  }

  const resetFilters = () => {
    setFilter({ type: '', search: '', dateFrom: '', dateTo: '' })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1>🔄 История перемещений</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowMovementForm(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          ➕ Новое перемещение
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
          <div style={{ fontSize: '12px', color: '#666' }}>Всего перемещений</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1890ff' }}>{stats.total}</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>За этот месяц</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}>{stats.thisMonth}</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Выдач техники</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}>{stats.byType.issuance || 0}</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Возвратов</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#faad14' }}>{stats.byType.return || 0}</div>
        </div>
      </div>

      {/* Фильтры */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3>Фильтры</h3>
          <button onClick={resetFilters} style={{ background: 'none', border: 'none', color: '#1890ff', cursor: 'pointer' }}>
            Сбросить
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Тип перемещения</label>
            <select
              value={filter.type}
              onChange={(e) => setFilter(prev => ({ ...prev, type: e.target.value }))}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #d9d9d9',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              <option value="">Все типы</option>
              <option value="internal">Внутреннее</option>
              <option value="issuance">Выдача</option>
              <option value="return">Возврат</option>
              <option value="write_off">Списание</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>С даты</label>
            <input
              type="date"
              value={filter.dateFrom}
              onChange={(e) => setFilter(prev => ({ ...prev, dateFrom: e.target.value }))}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #d9d9d9',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>По дату</label>
            <input
              type="date"
              value={filter.dateTo}
              onChange={(e) => setFilter(prev => ({ ...prev, dateTo: e.target.value }))}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #d9d9d9',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Поиск</label>
            <input
              type="text"
              placeholder="Поиск по технике или причине..."
              value={filter.search}
              onChange={(e) => setFilter(prev => ({ ...prev, search: e.target.value }))}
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

      {/* Список перемещений */}
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e8e8e8', textAlign: 'left' }}>
                <th style={{ padding: '12px' }}>Дата</th>
                <th style={{ padding: '12px' }}>Техника</th>
                <th style={{ padding: '12px' }}>Тип</th>
                <th style={{ padding: '12px' }}>Откуда</th>
                <th style={{ padding: '12px' }}>Куда</th>
                <th style={{ padding: '12px' }}>Причина</th>
                <th style={{ padding: '12px' }}>Пользователь</th>
              </tr>
            </thead>
            <tbody>
              {filteredMovements.map(movement => (
                <tr key={movement.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '12px' }}>{movement.date}</td>
                  <td style={{ padding: '12px' }}>
                    <div>
                      <strong>{movement.item?.name}</strong>
                      <div style={{ fontSize: '12px', color: '#666' }}>{movement.item?.serial_id}</div>
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: '4px',
                      background: `${getMovementTypeColor(movement.movement_type)}20`,
                      color: getMovementTypeColor(movement.movement_type),
                      fontSize: '12px'
                    }}>
                      {getMovementTypeText(movement.movement_type)}
                    </span>
                  </td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>
                    {formatAddress(movement.from_address)}
                  </td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>
                    {formatAddress(movement.to_address)}
                  </td>
                  <td style={{ padding: '12px', maxWidth: '200px' }}>
                    <div style={{ fontSize: '12px', wordBreak: 'break-word' }}>
                      {movement.reason}
                    </div>
                  </td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>
                    {movement.user_id === 1 ? 'Администратор' : `Пользователь #${movement.user_id}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredMovements.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              Нет данных о перемещениях
            </div>
          )}
        </div>
      </div>

      {/* Модальное окно */}
      {showMovementForm && (
        <MovementForm
          onClose={() => setShowMovementForm(false)}
          onSuccess={() => {
            loadData()
            setShowMovementForm(false)
          }}
        />
      )}
    </div>
  )
}

export default MovementsList