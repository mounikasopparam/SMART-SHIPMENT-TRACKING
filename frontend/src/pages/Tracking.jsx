import React, { useState } from 'react';

const Tracking = () => {
  const [trackingId, setTrackingId] = useState('');
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    setError('');
    setShipment(null);

    try {
      const response = await fetch(`http://localhost:5000/api/track/${trackingId}`);
      const data = await response.json();

      if (response.ok) {
        setShipment(data);
      } else {
        setError(data.message || 'Shipment ID not found!');
      }
    } catch (err) {
      setError('Unable to connect to the server!');
    }
  };

  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <h2>Shipment Tracking</h2>
      <form onSubmit={handleTrack}>
        <input
          type="text"
          placeholder="Enter Tracking ID (e.g., 45, 101, 202)"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
          style={{ padding: '8px', marginRight: '10px', width: '250px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Track</button>
      </form>

      {error && <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>}

      {shipment && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px', display: 'inline-block', textAlign: 'left' }}>
          <h3>Live Shipment Details:</h3>
          <p><strong>Tracking ID:</strong> {shipment.id}</p>
          <p><strong>Status:</strong> {shipment.status}</p>
          <p><strong>Current Location:</strong> {shipment.location}</p>
          <p><strong>Last Updated (Real-time):</strong> {shipment.currentTime}</p>
          <p><strong>Expected Delivery:</strong> {shipment.expected}</p>
        </div>
      )}
    </div>
  );
};

export default Tracking;