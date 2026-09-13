import React, { useState } from 'react';
import { API_URL } from '../config';

const Tracking = () => {
  const [id, setId] = useState('');
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    setError('');
    setShipment(null);

    try {
      // const response = await fetch(`https://smart-shipment-tracking-aj5k.onrender.com/api/track/${id}`);
      const response = await fetch(`${API_URL}/api/track/${id}`);
      const data = await response.json();

      if (response.ok) {
        setShipment(data);
      } else {
        setError(data.message || 'Shipment ID not found!');
      }
    } catch (err) {
      setError('Server Error! Please try again later.');
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Shipment Tracking</h1>
      <p>Track your shipment here.</p>

      {/* Input Box and Button Section */}
      <form onSubmit={handleTrack} style={{ marginTop: '20px' }}>
        <input
          type="text"
          placeholder="Enter Tracking ID..."
          value={id}
          onChange={(e) => setId(e.target.value)}
          style={{ padding: '10px', width: '250px', marginRight: '10px' }}
          required
        />
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Track
        </button>
      </form>

      {/* Display Messages / Results */}
      {error && <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>}

      {shipment && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px', display: 'inline-block' }}>
          <h3>Shipment Details</h3>
          <p><strong>ID:</strong> {shipment.id || id}</p>
          <p><strong>Status:</strong> {shipment.status}</p>
          <p><strong>Location:</strong> {shipment.location}</p>
        </div>
      )}
    </div>
  );
};

export default Tracking;