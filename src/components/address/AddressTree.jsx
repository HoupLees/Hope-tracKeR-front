// src/components/address/AddressTree.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../../services/api'

const AddressTree = ({ onSelectAddress, selectedAddressId }) => {
  const [addresses, setAddresses] = useState([])
  const [expandedNodes, setExpandedNodes] = useState({})

  useEffect(() => {
    loadAddresses()
  }, [])

  const loadAddresses = () => {
    const allAddresses = api.getAll('ADDRESSES')
    setAddresses(allAddresses)
  }

  // Группировка адресов по филиалам и корпусам
  const getTreeData = () => {
    const tree = {}
    
    addresses.forEach(addr => {
      if (!tree[addr.branch]) {
        tree[addr.branch] = {}
      }
      if (!tree[addr.branch][addr.building]) {
        tree[addr.branch][addr.building] = {}
      }
      if (!tree[addr.branch][addr.building][addr.floor]) {
        tree[addr.branch][addr.building][addr.floor] = []
      }
      tree[addr.branch][addr.building][addr.floor].push(addr)
    })
    
    return tree
  }

  const toggleNode = (path) => {
    setExpandedNodes(prev => ({ ...prev, [path]: !prev[path] }))
  }

  const renderTree = () => {
    const treeData = getTreeData()
    
    return Object.entries(treeData).map(([branch, buildings]) => (
      <div key={branch} style={{ marginLeft: '0px' }}>
        <div 
          style={{ 
            padding: '8px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            background: expandedNodes[branch] ? '#e6f7ff' : 'transparent',
            borderLeft: '3px solid #1890ff',
            marginBottom: '4px'
          }}
          onClick={() => toggleNode(branch)}
        >
          📁 {branch}
        </div>
        
        {expandedNodes[branch] && Object.entries(buildings).map(([building, floors]) => (
          <div key={`${branch}-${building}`} style={{ marginLeft: '20px' }}>
            <div 
              style={{ 
                padding: '6px', 
                cursor: 'pointer',
                fontWeight: 'bold',
                background: expandedNodes[`${branch}-${building}`] ? '#e6f7ff' : 'transparent'
              }}
              onClick={() => toggleNode(`${branch}-${building}`)}
            >
              🏢 Корпус {building}
            </div>
            
            {expandedNodes[`${branch}-${building}`] && Object.entries(floors).map(([floor, rooms]) => (
              <div key={`${branch}-${building}-${floor}`} style={{ marginLeft: '20px' }}>
                <div 
                  style={{ 
                    padding: '6px', 
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    background: expandedNodes[`${branch}-${building}-${floor}`] ? '#e6f7ff' : 'transparent'
                  }}
                  onClick={() => toggleNode(`${branch}-${building}-${floor}`)}
                >
                  📍 Этаж {floor}
                </div>
                
                {expandedNodes[`${branch}-${building}-${floor}`] && rooms.map(room => (
                  <div 
                    key={room.id}
                    style={{ 
                      padding: '6px', 
                      marginLeft: '20px',
                      cursor: 'pointer',
                      background: selectedAddressId === room.id ? '#bae7ff' : 'transparent',
                      borderRadius: '4px',
                      transition: 'all 0.2s'
                    }}
                    onClick={() => onSelectAddress(room)}
                    onMouseEnter={(e) => {
                      if (selectedAddressId !== room.id) {
                        e.currentTarget.style.background = '#f5f5f5'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedAddressId !== room.id) {
                        e.currentTarget.style.background = 'transparent'
                      }
                    }}
                  >
                    🪑 Кабинет {room.room}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    ))
  }

  return (
    <div style={{ 
      border: '1px solid #d9d9d9', 
      borderRadius: '8px', 
      padding: '16px',
      maxHeight: '500px',
      overflowY: 'auto'
    }}>
      <h4 style={{ marginBottom: '16px' }}>📍 Адресное хранение</h4>
      {renderTree()}
    </div>
  )
}

export default AddressTree