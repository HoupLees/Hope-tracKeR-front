import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  // Демо-данные для главной страницы
  const [stats, setStats] = useState({
    totalEquipment: 0,
    totalStorage: 0,
    inRepair: 0,
    toBeWrittenOff: 0,
  });

  const [recentMovements, setRecentMovements] = useState([]);
  const [ageDistribution, setAgeDistribution] = useState({
    lessThan1Year: 0,
    between1And3: 0,
    moreThan3: 0,
  });

  // Симуляция загрузки данных
  useEffect(() => {
    // В будущем здесь будет API-запрос
    setStats({
      totalEquipment: 347,
      totalStorage: 12,
      inRepair: 8,
      toBeWrittenOff: 3,
    });

    setRecentMovements([
      {
        id: 1,
        equipment: 'Ноутбук Lenovo T14',
        from: 'Главный склад',
        to: 'Филиал Москва',
        date: '2026-06-11',
        status: 'перемещён',
      },
      {
        id: 2,
        equipment: 'Принтер HP LaserJet',
        from: 'Бухгалтерия',
        to: 'Ремонт',
        date: '2026-06-10',
        status: 'передан в ремонт',
      },
      {
        id: 3,
        equipment: 'Монитор Dell 24"',
        from: 'Склад',
        to: 'Отдел разработки',
        date: '2026-06-09',
        status: 'выдан',
      },
    ]);

    setAgeDistribution({
      lessThan1Year: 45,
      between1And3: 187,
      moreThan3: 115,
    });
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '24px' }}>📊 Дашборд</h1>

      {/* Карточки со статистикой */}
      <div className="stat-grid">
        <div className="card">
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
            Всего техники
          </div>
          <div
            style={{ fontSize: '32px', fontWeight: 'bold', color: '#1890ff' }}
          >
            {stats.totalEquipment}
          </div>
          <div style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>
            единиц
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
            Складских мест
          </div>
          <div
            style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}
          >
            {stats.totalStorage}
          </div>
          <div style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>
            адресов хранения
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
            В ремонте
          </div>
          <div
            style={{ fontSize: '32px', fontWeight: 'bold', color: '#faad14' }}
          >
            {stats.inRepair}
          </div>
          <div style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>
            требуют внимания
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
            К списанию
          </div>
          <div
            style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff4d4f' }}
          >
            {stats.toBeWrittenOff}
          </div>
          <div style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>
            по истечению срока
          </div>
        </div>
      </div>

      {/* Распределение по возрасту */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ marginBottom: '16px' }}>
          📈 Распределение техники по возрасту
        </h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: '8px' }}>До 1 года</div>
            <div
              style={{
                height: '30px',
                background: '#e6f7ff',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${
                    (ageDistribution.lessThan1Year / stats.totalEquipment) * 100
                  }%`,
                  height: '100%',
                  background: '#1890ff',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '8px',
                  color: 'white',
                  fontSize: '12px',
                }}
              >
                {ageDistribution.lessThan1Year} шт
              </div>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: '8px' }}>1-3 года</div>
            <div
              style={{
                height: '30px',
                background: '#f6ffed',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${
                    (ageDistribution.between1And3 / stats.totalEquipment) * 100
                  }%`,
                  height: '100%',
                  background: '#52c41a',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '8px',
                  color: 'white',
                  fontSize: '12px',
                }}
              >
                {ageDistribution.between1And3} шт
              </div>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: '8px' }}>Более 3 лет</div>
            <div
              style={{
                height: '30px',
                background: '#fff2e8',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${
                    (ageDistribution.moreThan3 / stats.totalEquipment) * 100
                  }%`,
                  height: '100%',
                  background: '#ff7a45',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '8px',
                  color: 'white',
                  fontSize: '12px',
                }}
              >
                {ageDistribution.moreThan3} шт
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Последние перемещения */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <h3>🔄 Последние операции</h3>
          <button className="btn btn-primary">Все операции</button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr
                style={{ borderBottom: '1px solid #e8e8e8', textAlign: 'left' }}
              >
                <th style={{ padding: '12px' }}>Оборудование</th>
                <th style={{ padding: '12px' }}>Откуда</th>
                <th style={{ padding: '12px' }}>Куда</th>
                <th style={{ padding: '12px' }}>Дата</th>
                <th style={{ padding: '12px' }}>Статус</th>
              </tr>
            </thead>
            <tbody>
              {recentMovements.map((movement) => (
                <tr
                  key={movement.id}
                  style={{ borderBottom: '1px solid #f0f0f0' }}
                >
                  <td style={{ padding: '12px' }}>{movement.equipment}</td>
                  <td style={{ padding: '12px' }}>{movement.from}</td>
                  <td style={{ padding: '12px' }}>{movement.to}</td>
                  <td style={{ padding: '12px' }}>{movement.date}</td>
                  <td style={{ padding: '12px' }}>
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background:
                          movement.status === 'перемещён'
                            ? '#e6f7ff'
                            : '#fff7e6',
                        color:
                          movement.status === 'перемещён'
                            ? '#1890ff'
                            : '#fa8c16',
                      }}
                    >
                      {movement.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
