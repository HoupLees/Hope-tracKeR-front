// src/components/consumables/ConsumableHistory.jsx
import React, { useState, useEffect } from 'react'
import { api } from '../../services/api'

const ConsumableHistory = ({ consumable, onClose }) => {
  const [movements, setMovements] = useState([])

  useEffect(() => {
    loadHistory()
  }, [consumable])

  const loadHistory = () => {
    const allMovements = api.getAll('CONSUMABLE_MOVEMENTS')
    const consumableMovements = allMovements
      .filter(m => m.consumable_id === consumable.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
    setMovements(consumableMovements)
  }

  const getMovementTypeText = (type) => {
    const types = {
      receipt: '📥 Приход',
      issue: '📤 Выдача',
      write_off: '❌ Списание',
      return: '🔄 Возврат'
    }
    return types[type] || type
  }

  const getMovementTypeColor = (type) => {
    const colors = {
      receipt: '#52c41a',
      issue: '#1890ff',
      write_off: '#ff4d4f',
      return: '#faad14'
    }
    return colors[type] || '#999'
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
        maxWidth: '1000px',
        maxHeight: '80vh',
        overflowY: 'auto',
        padding: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2>📜 История движений: {consumable.name}</h2>
          <button onClick={onClose} style={{ fontSize: '24px', cursor: 'pointer', background: 'none', border: 'none' }}>×</button>
        </div>

        <div style={{ marginBottom: '20px', padding: '12px', background: '#f5f5f5', borderRadius: '8px' }}>
          <div><strong>Текущий остаток:</strong> <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#1890ff' }}>{consumable.quantity} {consumable.unit}</span></div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e8e8e8', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Дата</th>
              <th style={{ padding: '12px' }}>Тип</th>
              <th style={{ padding: '12px' }}>Количество</th>
              <th style={{ padding: '12px' }}>Label</th>
              <th style={{ padding: '12px' }}>Получатель/Поставщик</th>
              <th style={{ padding: '12px' }}>Причина</th>
             </tr>
          </thead>
          <tbody>
            {movements.map(movement => (
              <tr key={movement.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px' }}>{movement.date}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: `${getMovementTypeColor(movement.type)}20`,
                    color: getMovementTypeColor(movement.type),
                    fontSize: '12px'
                  }}>
                    {getMovementTypeText(movement.type)}
                  </span>
                </td>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>
                  {movement.type === 'issue' || movement.type === 'write_off' ? '-' : '+'}
                  {movement.quantity} {consumable.unit}
                </td>
                <td style={{ padding: '12px' }}>
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: '#e6f7ff',
                    color: '#1890ff',
                    fontSize: '12px'
                  }}>
                    🏷️ {movement.label}
                  </span>
                </td>
                <td style={{ padding: '12px', fontSize: '12px' }}>
                  {movement.to_user || movement.supplier || '-'}
                </td>
                <td style={{ padding: '12px', fontSize: '12px', maxWidth: '250px' }}>
                  {movement.reason}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {movements.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
            Нет истории движений
          </div>
        )}
      </div>
    </div>
  )
}

export default ConsumableHistory