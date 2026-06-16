// src/pages/EquipmentList.jsx
import React, { useState, useEffect, Fragment } from 'react'  // Добавьте Fragment
import { api } from '../services/api'
import { getAllBrands } from '../services/BrandService'
import RepairForm from '../components/repair/RepairForm'
import AddEquipmentForm from '../components/equipment/AddEquipmentForm'
import MovementForm from '../components/movement/MovementForm'

const EquipmentList = () => {
  const [items, setItems] = useState([])
  const [selectedItem, setSelectedItem] = useState(null)
  const [showRepairForm, setShowRepairForm] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [showMovementForm, setShowMovementForm] = useState(false)
  const [selectedItemForMovement, setSelectedItemForMovement] = useState(null)
  const [filter, setFilter] = useState({ status: '', category: '', brand: '' })
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [showDetails, setShowDetails] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    try {
      const itemsWithDetails = api.getItemsWithDetails()
      setItems(itemsWithDetails || [])
      setCategories(api.getAll('CATEGORIES') || [])
      setBrands(api.getAll('BRANDS') || [])
    } catch (error) {
      console.error('Ошибка загрузки данных:', error)
    }
  }

  const getStatusText = (status) => {
    const statusMap = {
      'in_use': 'В использовании',
      'in_stock': 'На складе',
      'in_repair': 'В ремонте',
      'written_off': 'Списано'
    }
    return statusMap[status] || status
  }

  const getStatusColor = (status) => {
    const colorMap = {
      'in_use': '#52c41a',
      'in_stock': '#1890ff',
      'in_repair': '#faad14',
      'written_off': '#ff4d4f'
    }
    return colorMap[status] || '#999'
  }

  const filteredItems = items.filter(item => {
    if (filter.status && item.status !== filter.status) return false
    if (filter.category && item.category_id !== parseInt(filter.category)) return false
    if (filter.brand && item.brand_id !== parseInt(filter.brand)) return false
    return true
  })

  const handleRepair = (item) => {
    setSelectedItem(item)
    setShowRepairForm(true)
  }

  const handleMovement = (item) => {
    setSelectedItemForMovement(item)
    setShowMovementForm(true)
  }

  const getAgeText = (age) => {
    const ageMap = {
      'lessThan1Year': 'до 1 года',
      'between1And3': '1-3 года',
      'moreThan3': 'более 3 лет'
    }
    return ageMap[age] || 'неизвестно'
  }

  const getAgeColor = (age) => {
    const colorMap = {
      'lessThan1Year': '#52c41a',
      'between1And3': '#1890ff',
      'moreThan3': '#ff7a45'
    }
    return colorMap[age] || '#999'
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1>📋 Управление техникой</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowAddForm(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          ➕ Добавить технику
        </button>
      </div>

      {/* Фильтры */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          <select 
            className="btn" 
            style={{ background: '#f5f5f5' }}
            onChange={(e) => setFilter(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="">Все статусы</option>
            <option value="in_use">В использовании</option>
            <option value="in_stock">На складе</option>
            <option value="in_repair">В ремонте</option>
          </select>

          <select 
            className="btn" 
            style={{ background: '#f5f5f5' }}
            onChange={(e) => setFilter(prev => ({ ...prev, category: e.target.value }))}
          >
            <option value="">Все категории</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          <select 
            className="btn" 
            style={{ background: '#f5f5f5' }}
            onChange={(e) => setFilter(prev => ({ ...prev, brand: e.target.value }))}
          >
            <option value="">Все бренды</option>
            {brands.map(brand => (
              <option key={brand.id} value={brand.id}>{brand.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Статистика */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '16px', 
        marginBottom: '20px' 
      }}>
        <div className="card" style={{ padding: '12px' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Всего</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{filteredItems.length}</div>
        </div>
        <div className="card" style={{ padding: '12px' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>В использовании</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
            {filteredItems.filter(i => i.status === 'in_use').length}
          </div>
        </div>
        <div className="card" style={{ padding: '12px' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>На складе</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
            {filteredItems.filter(i => i.status === 'in_stock').length}
          </div>
        </div>
        <div className="card" style={{ padding: '12px' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>В ремонте</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#faad14' }}>
            {filteredItems.filter(i => i.status === 'in_repair').length}
          </div>
        </div>
      </div>

      {/* Таблица техники */}
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e8e8e8', textAlign: 'left' }}>
                <th style={{ padding: '12px' }}>Серийный номер</th>
                <th style={{ padding: '12px' }}>Наименование</th>
                <th style={{ padding: '12px' }}>Категория</th>
                <th style={{ padding: '12px' }}>Бренд</th>
                <th style={{ padding: '12px' }}>Статус</th>
                <th style={{ padding: '12px' }}>Возраст</th>
                <th style={{ padding: '12px' }}>Местоположение</th>
                <th style={{ padding: '12px' }}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <Fragment key={item.id}>
                  <tr style={{ borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}>
                    <td style={{ padding: '12px' }} onClick={() => setShowDetails(showDetails === item.id ? null : item.id)}>
                      🔍 {item.serial_id}
                    </td>
                    <td style={{ padding: '12px' }} onClick={() => setShowDetails(showDetails === item.id ? null : item.id)}>
                      {item.name}
                    </td>
                    <td style={{ padding: '12px' }} onClick={() => setShowDetails(showDetails === item.id ? null : item.id)}>
                      {item.category}
                    </td>
                    <td style={{ padding: '12px' }} onClick={() => setShowDetails(showDetails === item.id ? null : item.id)}>
                      {item.brand}
                    </td>
                    <td style={{ padding: '12px' }} onClick={() => setShowDetails(showDetails === item.id ? null : item.id)}>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: `${getStatusColor(item.status)}20`,
                        color: getStatusColor(item.status)
                      }}>
                        {getStatusText(item.status)}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }} onClick={() => setShowDetails(showDetails === item.id ? null : item.id)}>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: `${getAgeColor(item.age)}20`,
                        color: getAgeColor(item.age),
                        fontSize: '12px'
                      }}>
                        {getAgeText(item.age)}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }} onClick={() => setShowDetails(showDetails === item.id ? null : item.id)}>
                      {item.address ? `${item.address.branch} / ${item.address.room}` : '-'}
                    </td>
                    <td style={{ padding: '12px' }}>
                      {item.status !== 'in_repair' && (
                        <button 
                          className="btn"
                          style={{ background: '#faad14', color: 'white', marginRight: '8px' }}
                          onClick={(e) => {
                            e.stopPropagation()
                            handleRepair(item)
                          }}
                        >
                          В ремонт
                        </button>
                      )}
                      <button 
                        className="btn" 
                        style={{ background: '#1890ff', color: 'white' }}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleMovement(item)
                        }}
                      >
                        Переместить
                      </button>
                    </td>
                  </tr>
                  {showDetails === item.id && (
                    <tr style={{ background: '#fafafa' }}>
                      <td colSpan="8" style={{ padding: '16px' }}>
                        <div style={{ borderTop: '1px solid #e8e8e8', paddingTop: '12px' }}>
                          <h4 style={{ marginBottom: '12px' }}>📋 Детальная информация</h4>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', fontSize: '14px' }}>
                            <div><strong>Дата добавления:</strong> {item.added_date}</div>
                            <div><strong>Полный адрес:</strong> {item.address ? 
                              `${item.address.branch} / Корпус ${item.address.building} / Этаж ${item.address.floor} / Кабинет ${item.address.room}` : '-'}
                            </div>
                            {item.attributes && item.attributes.length > 0 && (
                              <div style={{ gridColumn: '1 / -1', marginTop: '8px' }}>
                                <strong>Характеристики:</strong>
                                <ul style={{ marginTop: '4px', marginLeft: '20px' }}>
                                  {item.attributes.map(attr => (
                                    <li key={attr.id}><strong>{attr.name}:</strong> {attr.value}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                       </td>
                     </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Модальные окна */}
      {showAddForm && (
        <AddEquipmentForm
          onClose={() => setShowAddForm(false)}
          onSuccess={() => {
            loadData()
            setShowAddForm(false)
          }}
        />
      )}

      {showRepairForm && selectedItem && (
        <RepairForm
          item={selectedItem}
          onClose={() => setShowRepairForm(false)}
          onSuccess={() => {
            loadData()
            setShowRepairForm(false)
          }}
        />
      )}

      {showMovementForm && selectedItemForMovement && (
        <MovementForm
          item={selectedItemForMovement}
          onClose={() => {
            setShowMovementForm(false)
            setSelectedItemForMovement(null)
          }}
          onSuccess={() => {
            loadData()
            setShowMovementForm(false)
            setSelectedItemForMovement(null)
          }}
        />
      )}
    </div>
  )
}

export default EquipmentList