// src/admin/components/Dashboard.jsx
// AdminJS custom dashboard component

import React, { useState, useEffect } from 'react';
import { ApiClient } from 'adminjs';

const Dashboard = () => {
  const api = new ApiClient();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getDashboard()
      .then((res) => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const cardStyle = {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    border: '1px solid rgba(100, 200, 255, 0.2)',
    borderRadius: '12px',
    padding: '24px',
    color: '#fff',
    minWidth: '200px',
    flex: 1,
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
  };

  const statValueStyle = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#64c8ff',
    margin: '8px 0 4px',
  };

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>
        Loading dashboard...
      </div>
    );
  }

  return (
    <div style={{ padding: '32px', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#fff', marginBottom: '8px', fontSize: '1.8rem' }}>
        🛒 eCommerce Admin Dashboard
      </h1>
      <p style={{ color: '#888', marginBottom: '32px' }}>
        System overview and key metrics
      </p>

      {/* Stats Cards */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
        <div style={cardStyle}>
          <div style={{ color: '#aaa', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            👥 Total Users
          </div>
          <div style={statValueStyle}>{stats?.totalUsers ?? '–'}</div>
          <div style={{ color: '#64ff96', fontSize: '0.8rem' }}>Registered accounts</div>
        </div>

        <div style={cardStyle}>
          <div style={{ color: '#aaa', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            📦 Total Orders
          </div>
          <div style={statValueStyle}>{stats?.totalOrders ?? '–'}</div>
          <div style={{ color: '#ffd96a', fontSize: '0.8rem' }}>All time orders</div>
        </div>

        <div style={cardStyle}>
          <div style={{ color: '#aaa', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            💰 Total Revenue
          </div>
          <div style={statValueStyle}>${stats?.totalRevenue ?? '–'}</div>
          <div style={{ color: '#ff9f6a', fontSize: '0.8rem' }}>Delivered orders only</div>
        </div>

        <div style={cardStyle}>
          <div style={{ color: '#aaa', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            🛍️ Total Products
          </div>
          <div style={statValueStyle}>{stats?.totalProducts ?? '–'}</div>
          <div style={{ color: '#c964ff', fontSize: '0.8rem' }}>Active products</div>
        </div>
      </div>

      {/* Order Status Breakdown */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          border: '1px solid rgba(100, 200, 255, 0.2)',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '24px',
        }}
      >
        <h3 style={{ color: '#fff', marginTop: 0, marginBottom: '16px' }}>📊 Orders by Status</h3>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {stats?.ordersByStatus?.map((s) => (
            <div
              key={s.status}
              style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '8px',
                padding: '12px 20px',
                textAlign: 'center',
              }}
            >
              <div style={{ color: '#888', fontSize: '0.8rem', textTransform: 'capitalize' }}>
                {s.status}
              </div>
              <div style={{ color: '#64c8ff', fontSize: '1.5rem', fontWeight: 'bold' }}>
                {s.count}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          border: '1px solid rgba(100, 200, 255, 0.2)',
          borderRadius: '12px',
          padding: '24px',
        }}
      >
        <h3 style={{ color: '#fff', marginTop: 0, marginBottom: '16px' }}>🕐 Recent Orders</h3>
        {stats?.recentOrders?.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccc', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ textAlign: 'left', padding: '8px', color: '#888' }}>Order ID</th>
                <th style={{ textAlign: 'left', padding: '8px', color: '#888' }}>Customer</th>
                <th style={{ textAlign: 'left', padding: '8px', color: '#888' }}>Status</th>
                <th style={{ textAlign: 'right', padding: '8px', color: '#888' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order) => (
                <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '10px 8px' }}>#{order.id}</td>
                  <td style={{ padding: '10px 8px' }}>{order.userName}</td>
                  <td style={{ padding: '10px 8px' }}>
                    <span
                      style={{
                        padding: '2px 10px',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        background:
                          order.status === 'delivered'
                            ? 'rgba(100,255,150,0.15)'
                            : order.status === 'cancelled'
                            ? 'rgba(255,100,100,0.15)'
                            : 'rgba(100,200,255,0.15)',
                        color:
                          order.status === 'delivered'
                            ? '#64ff96'
                            : order.status === 'cancelled'
                            ? '#ff6464'
                            : '#64c8ff',
                      }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: '10px 8px', textAlign: 'right' }}>
                    ${parseFloat(order.totalAmount).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p style={{ color: '#555' }}>No recent orders.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
