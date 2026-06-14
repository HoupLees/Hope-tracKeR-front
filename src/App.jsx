// src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import EquipmentList from './pages/EquipmentList'
import AddressTree from './components/address/AddressTree'
import RepairsList from './pages/RepairsList'


function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/repairs" element={<RepairsList />} />
          <Route path="/equipment" element={<EquipmentList />} />
          <Route path="/addresses" element={
            <div>
              <h1 style={{ marginBottom: '24px' }}>📍 Адресное хранение</h1>
              <div style={{ maxWidth: '500px' }}>
                <AddressTree onSelectAddress={(addr) => console.log('Selected:', addr)} />
              </div>
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App