import React from 'react';

const Dashboard = () => {
  const orders = [
    { id: "ORD-9081", customer: "Mounika", address: "Madhapur, Hyderabad", item: "Laptop Stand", status: "In Transit" },
    { id: "ORD-9082", customer: "Rajesh", address: "Gachibowli, Hyderabad", item: "Wireless Mouse", status: "Delivered" },
    { id: "ORD-9083", customer: "Anusha", address: "MGM Road, Vijayawada", item: "Mechanical Keyboard", status: "Pending" }
  ];

  return (
    <div style={{ padding: '30px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Shipment Dashboard</h2>
      <p style={{ color: '#666' }}>Recent Orders & Delivery Status</p>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#333', color: '#fff' }}>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Order ID</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Customer</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Delivery Address</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Item</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{order.id}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{order.customer}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{order.address}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{order.item}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;