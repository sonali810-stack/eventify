// src/pages/owner/OwnerEventRequests.js (0 data version)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OwnerEventRequests = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('pending');
  
  // EMPTY ARRAY - NO BOOKING REQUESTS
  const bookingRequests = [];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      fontFamily: '"Inter", sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '1.5rem 2rem',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '700', color: '#0f172a', margin: '0 0 0.25rem 0' }}>Booking Requests</h1>
          <p style={{ color: '#64748b', margin: '0', fontSize: '1rem' }}>Review agency requests for your properties</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ color: '#059669', fontWeight: '600' }}>Welcome, Property Owner!</span>
          <button onClick={() => navigate('/owner/dashboard')} style={{
            background: '#059669', color: 'white', border: 'none', padding: '0.5rem 1rem',
            borderRadius: '8px', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer'
          }}>Back to Dashboard</button>
        </div>
      </div>

      <div style={{ padding: '2rem' }}>
        <div style={{
          background: 'white', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '1rem' }}>
            {[
              { key: 'all', label: 'All Requests', count: 0 },
              { key: 'pending', label: 'Pending', count: 0 },
              { key: 'approved', label: 'Approved', count: 0 },
              { key: 'rejected', label: 'Rejected', count: 0 }
            ].map(tab => (
              <button key={tab.key} onClick={() => setActiveFilter(tab.key)} style={{
                background: activeFilter === tab.key ? '#059669' : 'transparent',
                color: activeFilter === tab.key ? 'white' : '#64748b',
                border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px',
                fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer'
              }}>{tab.label} ({tab.count})</button>
            ))}
          </div>
        </div>

        <div style={{
          background: 'white', borderRadius: '12px', padding: '4rem 2rem', textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#374151', margin: '0 0 0.5rem 0' }}>No Booking Requests</h3>
          <p style={{ color: '#6b7280', margin: '0', fontSize: '1.1rem' }}>
            No booking requests have been received yet. Agencies will request to book your properties for events.
          </p>
          <button onClick={() => navigate('/owner/dashboard')} style={{
            marginTop: '2rem', background: '#059669', color: 'white', border: 'none',
            padding: '0.75rem 2rem', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer'
          }}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
};

export default OwnerEventRequests;
