// src/pages/AddressesManagement.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../services/api'

const AddressesManagement = () => {
  const [addresses, setAddresses] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)
  const [formData, setFormData] = useState({
    branch: '',
    building: '',
    floor: '',
    room: ''
  })
  const [errors, setErrors] = useState({})
  const [expandedBranches, setExpandedBranches] = useState({})

  useEffect(() => {
    loadAddresses()
  }, [])

  const loadAddresses = () => {
    const allAddresses = api.getAll('ADDRESSES')
    setAddresses(allAddresses)
  }

  const toggleBranch = (branch) => {
    setExpandedBranches(prev => ({ ...prev, [branch]: !prev[branch] }))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.branch.trim()) {
      newErrors.branch = 'Укажите филиал'
    }
    
    if (!formData.building.trim()) {
      newErrors.building = 'Укажите корпус'
    }
    
    if (!formData.floor.trim()) {
      newErrors.floor = 'Укажите этаж'
    }
    
    if (!formData.room.trim()) {
      newErrors.room = 'Укажите кабинет'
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
      branch: formData.branch,
      building: formData.building,
      floor: formData.floor,
      room: formData.room
    }
    
    if (editingAddress) {
      api.update('ADDRESSES', editingAddress.id, dataToSave)
    } else {
      api.create('ADDRESSES', dataToSave)
    }
    
    loadAddresses()
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      branch: '',
      building: '',
      floor: '',
      room: ''
    })
    setEditingAddress(null)
    setShowForm(false)
    setErrors({})
  }

  const handleEdit = (address) => {
    setEditingAddress(address)
    setFormData({
      branch: address.branch,
      building: address.building,
      floor: address.floor,
      room: address.room
    })
    setShowForm(true)
  }

  const handleDelete = (address) => {
    // Проверяем, используется ли адрес
    const items = api.getAll('ITEMS')
    const consumables = api.getAll('CONSUMABLES')
    const cartridges = api.getAll('CARTRIDGES')
    
    const isUsed = items.some(item => item.address_id === address.id) ||
                   consumables.some(c => c.location_address_id === address.id) ||
                   cartridges.some(c => c.location_address_id === address.id)
    
    if (isUsed) {
      alert('❌ Этот адрес используется в системе и не может быть удалён!')
      return
    }
    
    if (window.confirm(`Удалить адрес: ${address.branch} / ${address.building} / ${address.floor} / ${address.room}?`)) {
      api.delete('ADDRESSES', address.id)
      loadAddresses()
    }
  }

  // Группировка адресов по филиалам
  const groupedAddresses = addresses.reduce((acc, addr) => {
    if (!acc[addr.branch]) {
      acc[addr.branch] = []
    }
    acc[addr.branch].push(addr)
    return acc
  }, {})

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1>📍 Адресное хранение</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          ➕ Добавить адрес
        </button>
      </div>

      {/* Форма добавления/редактирования */}
      {showForm && (
        <div className="card" style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            {editingAddress ? '✏️ Редактирование адреса' : '➕ Добавление нового адреса'}
          </h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Филиал <span style={{ color: 'red' }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.branch}
                  onChange={(e) => setFormData(prev => ({ ...prev, branch: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.branch ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px'
                  }}
                  placeholder="Например: Москва"
                />
                {errors.branch && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.branch}</div>}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Корпус <span style={{ color: 'red' }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.building}
                  onChange={(e) => setFormData(prev => ({ ...prev, building: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.building ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px'
                  }}
                  placeholder="Например: А"
                />
                {errors.building && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.building}</div>}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Этаж <span style={{ color: 'red' }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.floor}
                  onChange={(e) => setFormData(prev => ({ ...prev, floor: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.floor ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px'
                  }}
                  placeholder="Например: 1"
                />
                {errors.floor && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.floor}</div>}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Кабинет <span style={{ color: 'red' }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.room}
                  onChange={(e) => setFormData(prev => ({ ...prev, room: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${errors.room ? '#ff4d4f' : '#d9d9d9'}`,
                    borderRadius: '4px'
                  }}
                  placeholder="Например: 101"
                />
                {errors.room && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.room}</div>}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button type="button" onClick={resetForm} className="btn" style={{ background: '#f5f5f5' }}>
                Отмена
              </button>
              <button type="submit" className="btn btn-primary">
                {editingAddress ? 'Сохранить' : 'Добавить'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Иерархический список адресов */}
      <div className="card">
        <h3 style={{ marginBottom: '16px' }}>📋 Список адресов</h3>
        
        {addresses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
            Нет добавленных адресов
          </div>
        ) : (
          <div>
            {Object.entries(groupedAddresses).map(([branch, branchAddresses]) => (
              <div key={branch} style={{ marginBottom: '12px' }}>
                <div 
                  style={{ 
                    padding: '10px 16px', 
                    background: '#e6f7ff', 
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                  onClick={() => toggleBranch(branch)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '20px' }}>📁</span>
                    <span style={{ fontWeight: 'bold', fontSize: '16px' }}>{branch}</span>
                    <span style={{ fontSize: '12px', color: '#666' }}>
                      ({branchAddresses.length} адресов)
                    </span>
                  </div>
                  <span>{expandedBranches[branch] ? '▼' : '▶'}</span>
                </div>
                
                {expandedBranches[branch] && (
                  <div style={{ marginTop: '8px', marginLeft: '20px' }}>
                    {/* Группировка по корпусам */}
                    {Object.entries(
                      branchAddresses.reduce((acc, addr) => {
                        if (!acc[addr.building]) {
                          acc[addr.building] = []
                        }
                        acc[addr.building].push(addr)
                        return acc
                      }, {})
                    ).map(([building, buildingAddresses]) => (
                      <div key={`${branch}-${building}`} style={{ marginBottom: '8px' }}>
                        <div style={{ 
                          padding: '8px 16px', 
                          background: '#f5f5f5', 
                          borderRadius: '6px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <span>🏢</span>
                          <span style={{ fontWeight: 'bold' }}>Корпус {building}</span>
                          <span style={{ fontSize: '12px', color: '#666' }}>
                            ({buildingAddresses.length} кабинетов)
                          </span>
                        </div>
                        
                        <div style={{ marginLeft: '20px', marginTop: '4px' }}>
                          {/* Группировка по этажам */}
                          {Object.entries(
                            buildingAddresses.reduce((acc, addr) => {
                              if (!acc[addr.floor]) {
                                acc[addr.floor] = []
                              }
                              acc[addr.floor].push(addr)
                              return acc
                            }, {})
                          ).map(([floor, floorAddresses]) => (
                            <div key={`${branch}-${building}-${floor}`} style={{ marginBottom: '4px' }}>
                              <div style={{ 
                                padding: '6px 16px', 
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                              }}>
                                <span>📍</span>
                                <span style={{ fontWeight: 'bold' }}>Этаж {floor}</span>
                              </div>
                              
                              <div style={{ marginLeft: '20px' }}>
                                {floorAddresses.map(addr => (
                                  <div 
                                    key={addr.id}
                                    style={{ 
                                      padding: '6px 16px', 
                                      marginBottom: '4px',
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                      background: '#fafafa',
                                      borderRadius: '4px',
                                      borderLeft: '3px solid #1890ff'
                                    }}
                                  >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                      <span>🪑</span>
                                      <span>Кабинет {addr.room}</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                      <button
                                        className="btn"
                                        style={{ 
                                          background: '#faad14', 
                                          color: 'white', 
                                          fontSize: '12px', 
                                          padding: '4px 8px' 
                                        }}
                                        onClick={() => handleEdit(addr)}
                                      >
                                        Ред.
                                      </button>
                                      <button
                                        className="btn"
                                        style={{ 
                                          background: '#ff4d4f', 
                                          color: 'white', 
                                          fontSize: '12px', 
                                          padding: '4px 8px' 
                                        }}
                                        onClick={() => handleDelete(addr)}
                                      >
                                        Удалить
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Статистика */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '16px', 
        marginTop: '20px' 
      }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Всего адресов</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1890ff' }}>
            {addresses.length}
          </div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Филиалов</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}>
            {Object.keys(groupedAddresses).length}
          </div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Корпусов</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#faad14' }}>
            {new Set(addresses.map(a => `${a.branch}-${a.building}`)).size}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddressesManagement