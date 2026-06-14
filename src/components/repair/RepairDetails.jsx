// src/components/repair/RepairDetails.jsx
import React from 'react'

const RepairDetails = ({ repair, onClose }) => {
  const formatAddress = (address) => {
    if (!address) return '-'
    return `${address.branch} / Корпус ${address.building} / Этаж ${address.floor} / Кабинет ${address.room}`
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
        maxWidth: '700px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2>📄 Акт приёма-передачи в ремонт #{repair.id}</h2>
          <button onClick={onClose} style={{ fontSize: '24px', cursor: 'pointer', background: 'none', border: 'none' }}>×</button>
        </div>

        {/* Информация о ремонте */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
            Основная информация
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <strong>Дата приёма:</strong>
              <div>{repair.date}</div>
            </div>
            <div>
              <strong>Дата завершения:</strong>
              <div>{repair.completion_date || 'В работе'}</div>
            </div>
            <div>
              <strong>Ответственный:</strong>
              <div>{repair.user?.name || 'Не указан'}</div>
            </div>
            <div>
              <strong>Статус:</strong>
              <div style={{ color: repair.completion_date ? '#52c41a' : '#faad14' }}>
                {repair.completion_date ? '✅ Завершён' : '🔧 В ремонте'}
              </div>
            </div>
          </div>
        </div>

        {/* Информация о технике */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
            📦 Информация о технике
          </h3>
          <div style={{ background: '#f5f5f5', padding: '16px', borderRadius: '8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <strong>Наименование:</strong>
                <div>{repair.item?.name}</div>
              </div>
              <div>
                <strong>Серийный номер:</strong>
                <div>{repair.item?.serial_id}</div>
              </div>
              <div>
                <strong>Категория:</strong>
                <div>{repair.item?.category}</div>
              </div>
              <div>
                <strong>Бренд:</strong>
                <div>{repair.item?.brand}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Местоположение */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
            📍 Перемещение техники
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ padding: '12px', background: '#e6f7ff', borderRadius: '8px' }}>
              <strong>Откуда:</strong>
              <div style={{ marginTop: '8px' }}>{formatAddress(repair.from_address)}</div>
            </div>
            <div style={{ padding: '12px', background: '#fff7e6', borderRadius: '8px' }}>
              <strong>Куда (ремонт):</strong>
              <div style={{ marginTop: '8px' }}>{formatAddress(repair.to_address)}</div>
            </div>
          </div>
        </div>

        {/* Описание неисправности */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #1890ff' }}>
            🔧 Описание неисправности
          </h3>
          <div style={{
            padding: '16px',
            background: '#fafafa',
            borderRadius: '8px',
            borderLeft: '4px solid #faad14'
          }}>
            {repair.desc_failure}
          </div>
        </div>

        {/* Кнопки действий */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid #e8e8e8' }}>
          <button
            onClick={() => {
              // Печать документа
              window.print()
            }}
            className="btn"
            style={{ background: '#f5f5f5' }}
          >
            🖨️ Печать акта
          </button>
          <button onClick={onClose} className="btn btn-primary">
            Закрыть
          </button>
        </div>
      </div>
    </div>
  )
}

export default RepairDetails