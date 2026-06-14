// src/pages/RepairsList.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../services/api'
import RepairForm from '../components/repair/RepairForm'
import RepairDetails from '../components/repair/RepairDetails'

const RepairsList = () => {
  const [repairs, setRepairs] = useState([])
  const [items, setItems] = useState([])
  const [addresses, setAddresses] = useState([])
  const [users, setUsers] = useState([])
  const [showRepairForm, setShowRepairForm] = useState(false)
  const [selectedRepair, setSelectedRepair] = useState(null)
  const [filter, setFilter] = useState({ status: '', search: '' })
  const [stats, setStats] = useState({
    active: 0,
    completed: 0,
    total: 0
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const allRepairs = api.getAll('REPAIRS')
    const allItems = api.getItemsWithDetails()
    const allAddresses = api.getAll('ADDRESSES')
    const allUsers = api.getAll('USERS')
    
    // Обогащаем данные о ремонтах
    const enrichedRepairs = allRepairs.map(repair => ({
      ...repair,
      item: allItems.find(i => i.id === repair.item_id),
      from_address: allAddresses.find(a => a.id === repair.from_address_id),
      to_address: allAddresses.find(a => a.id === repair.to_address_id),
      user: allUsers.find(u => u.id === repair.user_id)
    }))
    
    setRepairs(enrichedRepairs)
    setItems(allItems)
    setAddresses(allAddresses)
    setUsers(allUsers)
    
    // Статистика
    setStats({
      active: enrichedRepairs.filter(r => !r.completion_date).length,
      completed: enrichedRepairs.filter(r => r.completion_date).length,
      total: enrichedRepairs.length
    })
  }

  const handleCompleteRepair = (repairId) => {
    const repair = repairs.find(r => r.id === repairId)
    if (window.confirm('Подтвердите завершение ремонта и возврат техники на место?')) {
      // Обновляем статус ремонта
      api.update('REPAIRS', repairId, {
        completion_date: new Date().toISOString().split('T')[0],
        status: 'completed'
      })
      
      // Возвращаем технику на исходное место
      api.update('ITEMS', repair.item_id, {
        status: 'in_use',
        address_id: repair.from_address_id
      })
      
      loadData()
    }
  }

  const filteredRepairs = repairs.filter(repair => {
    if (filter.status === 'active' && repair.completion_date) return false
    if (filter.status === 'completed' && !repair.completion_date) return false
    if (filter.search) {
      const searchLower = filter.search.toLowerCase()
      return (
        repair.item?.serial_id?.toLowerCase().includes(searchLower) ||
        repair.item?.name?.toLowerCase().includes(searchLower) ||
        repair.desc_failure?.toLowerCase().includes(searchLower)
      )
    }
    return true
  })

  const getStatusBadge = (repair) => {
    if (repair.completion_date) {
      return { text: '✅ Завершён', color: '#52c41a', bg: '#f6ffed' }
    }
    return { text: '🔧 В ремонте', color: '#faad14', bg: '#fff7e6' }
  }

  const getDuration = (repair) => {
    if (!repair.date) return '-'
    const start = new Date(repair.date)
    const end = repair.completion_date ? new Date(repair.completion_date) : new Date()
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24))
    return `${days} дн.`
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1>🔧 Управление ремонтами</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowRepairForm(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          ➕ Оформить ремонт
        </button>
      </div>

      {/* Статистика */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '16px', 
        marginBottom: '20px' 
      }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Активные ремонты</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#faad14' }}>{stats.active}</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Завершённые</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}>{stats.completed}</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Всего ремонтов</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1890ff' }}>{stats.total}</div>
        </div>
      </div>

      {/* Фильтры */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Статус</label>
            <select
              value={filter.status}
              onChange={(e) => setFilter(prev => ({ ...prev, status: e.target.value }))}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #d9d9d9',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              <option value="">Все ремонты</option>
              <option value="active">В работе</option>
              <option value="completed">Завершённые</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Поиск</label>
            <input
              type="text"
              placeholder="Поиск по серийному номеру, названию или описанию..."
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

      {/* Список ремонтов */}
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e8e8e8', textAlign: 'left' }}>
                <th style={{ padding: '12px' }}>№</th>
                <th style={{ padding: '12px' }}>Техника</th>
                <th style={{ padding: '12px' }}>Серийный номер</th>
                <th style={{ padding: '12px' }}>Дата приёма</th>
                <th style={{ padding: '12px' }}>Длительность</th>
                <th style={{ padding: '12px' }}>Статус</th>
                <th style={{ padding: '12px' }}>Местоположение</th>
                <th style={{ padding: '12px' }}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredRepairs.map(repair => {
                const status = getStatusBadge(repair)
                return (
                  <tr key={repair.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px' }}>#{repair.id}</td>
                    <td style={{ padding: '12px' }}>
                      <div>
                        <strong>{repair.item?.name}</strong>
                        <div style={{ fontSize: '12px', color: '#666' }}>{repair.item?.brand} / {repair.item?.category}</div>
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>{repair.item?.serial_id}</td>
                    <td style={{ padding: '12px' }}>{repair.date}</td>
                    <td style={{ padding: '12px' }}>{getDuration(repair)}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: status.bg,
                        color: status.color,
                        fontSize: '12px'
                      }}>
                        {status.text}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontSize: '12px' }}>
                        {repair.to_address ? 
                          `${repair.to_address.branch} / ${repair.to_address.room}` : 
                          '-'
                        }
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button
                        className="btn"
                        style={{ background: '#1890ff', color: 'white', marginRight: '8px' }}
                        onClick={() => setSelectedRepair(repair)}
                      >
                        Детали
                      </button>
                      {!repair.completion_date && (
                        <button
                          className="btn"
                          style={{ background: '#52c41a', color: 'white' }}
                          onClick={() => handleCompleteRepair(repair.id)}
                        >
                          Завершить
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          
          {filteredRepairs.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              Нет данных о ремонтах
            </div>
          )}
        </div>
      </div>

      {/* Модальные окна */}
      {showRepairForm && (
        <RepairForm
          onClose={() => setShowRepairForm(false)}
          onSuccess={() => {
            loadData()
            setShowRepairForm(false)
          }}
        />
      )}

      {selectedRepair && (
        <RepairDetails
          repair={selectedRepair}
          onClose={() => setSelectedRepair(null)}
        />
      )}
    </div>
  )
}

export default RepairsList