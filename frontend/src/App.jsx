import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Tracking from './pages/Tracking';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav style={{ 
        padding: '15px 30px', 
        backgroundColor: '#1a1a1a', 
        color: '#fff', 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center' 
      }}>
        <h2 style={{ margin: 0, color: '#00d2ff' }}>SmartShipment</h2>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
          <Link to="/tracking" style={{ color: '#fff', textDecoration: 'none' }}>Tracking</Link>
          <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Login</Link>
          <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>Dashboard</Link>
        </div>
      </nav>

      {/* Page Routes */}
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Tracking />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <h2>Admin / User Login</h2>
              <form onSubmit={(e) => { e.preventDefault(); alert('Logged in successfully!'); }} style={{ display: 'inline-block', textAlign: 'left', marginTop: '20px' }}>
                <div style={{ marginBottom: '10px' }}>
                  <label>Email: </label><br />
                  <input type="email" required style={{ padding: '8px', width: '250px' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label>Password: </label><br />
                  <input type="password" required style={{ padding: '8px', width: '250px' }} />
                </div>
                <button type="submit" style={{ padding: '8px 20px', cursor: 'pointer' }}>Login</button>
              </form>
            </div>
          } />
          <Route path="*" element={<h2 style={{ textAlign: 'center', marginTop: '50px' }}>404 - Page Not Found</h2>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;