import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Header />
        <main style={{ padding: '24px' }}>{children}</main>
      </div>
    </div>
  );
};

export default Layout;
