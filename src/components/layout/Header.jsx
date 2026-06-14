import React from 'react';

const Header = () => {
  return (
    <header
      style={{
        background: '#001529',
        color: 'white',
        padding: '0 24px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
        📦 Система учёта техники
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <span>👤 Администратор</span>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
          }}
        >
          Выход
        </button>
      </div>
    </header>
  );
};

export default Header;
