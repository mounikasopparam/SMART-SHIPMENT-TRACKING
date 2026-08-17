import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Tracking from './pages/Tracking';

function App() {
  return (
    <Router>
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
          <div>
            <Link to="/" style={{ color: '#fff', marginRight: '20px', textDecoration: 'none' }}>Home</Link>
            <Link to="/tracking" style={{ color: '#fff', textDecoration: 'none' }}>Tracking</Link>
          </div>
        </nav>

        {/* Page Routes */}
        <div style={{ marginTop: '20px' }}>
          <Routes>
            {/* Directs root path / to Tracking component */}
            <Route path="/" element={<Tracking />} />
            <Route path="/tracking" element={<Tracking />} />
            
            {/* Fallback for undefined routes */}
            <Route path="*" element={<h2 style={{ textAlign: 'center', marginTop: '50px' }}>404 - Page Not Found</h2>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;