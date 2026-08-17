import React from 'react';

export default function Login() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Login to SmartShipment</h2>
      <form style={{ display: 'inline-block', textAlign: 'left' }}>
        <div>
          <label>Email:</label><br/>
          <input type="email" placeholder="Enter email" style={{ padding: '8px', margin: '8px 0', width: '200px' }} />
        </div>
        <div>
          <label>Password:</label><br/>
          <input type="password" placeholder="Enter password" style={{ padding: '8px', margin: '8px 0', width: '200px' }} />
        </div>
        <button type="submit" style={{ padding: '8px 16px', marginTop: '10px', cursor: 'pointer' }}>Login</button>
      </form>
    </div>
  );
}