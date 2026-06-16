// src/components/layout/Sidebar.jsx
import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  
  const menuItems = [
    { icon: '📊', label: 'Дашборд', path: '/' },
    { icon: '📦', label: 'Управление техникой', path: '/equipment' },
    { icon: '🖱️', label: 'Расходники', path: '/consumables' },
    { icon: '🖨️', label: 'Картриджи', path: '/cartridges' },
    { icon: '📍', label: 'Адресное хранение', path: '/addresses' },
    { icon: '🔄', label: 'Перемещения', path: '/movements' },
    { icon: '🔧', label: 'Ремонт', path: '/repairs' },
    { icon: '📄', label: 'Документы', path: '/documents' },
    { icon: '📊', label: 'Отчёты', path: '/reports' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <aside style={{
      width: '260px',
      background: '#fff',
      borderRight: '1px solid #e8e8e8',
      padding: '20px 0'
    }}>
      <nav>
        {menuItems.map(item => (
          <div
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              padding: '12px 24px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.2s',
              background: isActive(item.path) ? '#e6f7ff' : 'transparent',
              color: isActive(item.path) ? '#1890ff' : '#333',
              borderRight: isActive(item.path) ? '3px solid #1890ff' : 'none'
            }}
            onMouseEnter={(e) => {
              if (!isActive(item.path)) {
                e.currentTarget.style.background = '#f5f5f5'
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive(item.path)) {
                e.currentTarget.style.background = 'transparent'
              }
            }}
          >
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar