import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tracking from './pages/Tracking';

function App() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav style={{
        padding: '15px 30px',
        backgroundColor: '#1e293b',
        color: '#fff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        {/* Brand Name / Logo */}
        <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#38bdf8', letterSpacing: '0.5px' }}>
          SmartShipment
        </div>

        {/* Navigation Links */}
        <div style={{ display: 'flex', gap: '25px' }}>
          <Link to="/login" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>
            Login
          </Link>
          <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>
            Dashboard
          </Link>
          <Link to="/tracking" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>
            Tracking
          </Link>
        </div>
      </nav>

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tracking" element={<Tracking />} />
      </Routes>
    </div>
  );
}

export default App;