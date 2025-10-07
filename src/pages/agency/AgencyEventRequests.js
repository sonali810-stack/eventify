// src/pages/agency/AgencyEventRequests.js (GUARANTEED 0 DATA VERSION)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AgencyEventRequests = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('pending');
  
  // COMPLETELY EMPTY - NO DATA AT ALL
  const eventRequests = [];

  const filteredRequests = eventRequests.filter(request => 
    activeFilter === 'all' ? true : request.status === activeFilter
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      fontFamily: '"Inter", sans-serif'
    }}>
      {/* Header */}
      <div style={{
        background: 'white',
        padding: '1.5rem 2rem',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{
            fontSize: '1.8rem',
            fontWeight: '700',
            color: '#0f172a',
            margin: '0 0 0.25rem 0'
          }}>Event Requests</h1>
          <p style={{
            color: '#64748b',
            margin: '0',
            fontSize: '1rem'
          }}>Manage incoming event requests and bookings</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ color: '#7c3aed', fontWeight: '600' }}>
            Welcome, Event Pro Agency!
          </span>
          <button
            onClick={() => navigate('/agency/dashboard')}
            style={{
              background: '#7c3aed',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      <div style={{ padding: '2rem' }}>
        {/* Filter Tabs - ALL ZERO COUNTS */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '2rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            display: 'flex',
            gap: '1rem',
            borderBottom: '1px solid #e5e7eb',
            paddingBottom: '1rem',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => setActiveFilter('all')}
              style={{
                background: activeFilter === 'all' ? '#2563eb' : 'transparent',
                color: activeFilter === 'all' ? 'white' : '#64748b',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              All Requests (0)
            </button>
            <button
              onClick={() => setActiveFilter('pending')}
              style={{
                background: activeFilter === 'pending' ? '#2563eb' : 'transparent',
                color: activeFilter === 'pending' ? 'white' : '#64748b',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Pending (0)
            </button>
            <button
              onClick={() => setActiveFilter('approved')}
              style={{
                background: activeFilter === 'approved' ? '#2563eb' : 'transparent',
                color: activeFilter === 'approved' ? 'white' : '#64748b',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Approved (0)
            </button>
            <button
              onClick={() => setActiveFilter('rejected')}
              style={{
                background: activeFilter === 'rejected' ? '#2563eb' : 'transparent',
                color: activeFilter === 'rejected' ? 'white' : '#64748b',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Rejected (0)
            </button>
          </div>
        </div>

        {/* ALWAYS SHOWS EMPTY STATE SINCE eventRequests = [] */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '4rem 2rem',
          textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📅</div>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#374151',
            margin: '0 0 0.5rem 0'
          }}>No Event Requests</h3>
          <p style={{
            color: '#6b7280',
            margin: '0',
            fontSize: '1.1rem'
          }}>
            No event requests have been received yet. Once clients start requesting your services, they will appear here.
          </p>
          
          <button
            onClick={() => navigate('/agency/dashboard')}
            style={{
              marginTop: '2rem',
              background: '#7c3aed',
              color: 'white',
              border: 'none',
              padding: '0.75rem 2rem',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgencyEventRequests;
