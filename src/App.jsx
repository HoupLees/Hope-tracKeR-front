// src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import EquipmentList from './pages/EquipmentList'
import ConsumablesList from './pages/ConsumablesList'
import CartridgesList from './pages/CartridgesList'
import AddressesManagement from './pages/AddressesManagement'
import RepairsList from './pages/RepairsList'
import MovementsList from './pages/MovementsList'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/equipment" element={<EquipmentList />} />
          <Route path="/consumables" element={<ConsumablesList />} />
          <Route path="/cartridges" element={<CartridgesList />} />
          <Route path="/addresses" element={<AddressesManagement />} />
          <Route path="/movements" element={<MovementsList />} />
          <Route path="/repairs" element={<RepairsList />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App