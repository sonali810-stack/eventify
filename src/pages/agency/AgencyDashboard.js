// src/pages/agency/AgencyDashboard.js (Updated with Integrated Event Requests)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AgencyDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('browse-properties');
  
  // Check authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      const agencyAuth = localStorage.getItem('agencyAuthenticated');
      const agencyEmail = localStorage.getItem('agencyEmail');
      const loginTime = localStorage.getItem('agencyLoginTime');

      if (agencyAuth === 'true' && agencyEmail && loginTime) {
        const loginDate = new Date(loginTime);
        const now = new Date();
        const hoursDiff = (now - loginDate) / (1000 * 60 * 60);

        if (hoursDiff < 24) {
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem('agencyAuthenticated');
          localStorage.removeItem('agencyEmail');
          localStorage.removeItem('agencyLoginTime');
          navigate('/auth');
        }
      } else {
        navigate('/auth');
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('agencyAuthenticated');
    localStorage.removeItem('agencyEmail');
    localStorage.removeItem('agencyLoginTime');
    navigate('/');
  };

  // Loading state
  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Inter", sans-serif',
        color: 'white'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid rgba(102, 126, 234, 0.3)',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <p style={{ fontSize: '1.2rem', color: '#667eea' }}>Loading your dashboard...</p>
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const renderBrowseProperties = () => (
    <div style={{ padding: '2rem' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h2 style={{
          fontSize: '1.8rem',
          fontWeight: '600',
          color: '#4A5568',
          margin: '0'
        }}>Available Properties</h2>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#667eea'
        }}>
          <span style={{ fontSize: '1rem' }}>🎯</span>
          <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Choose Based on Commission</span>
        </div>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '3rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        textAlign: 'center',
        border: '1px solid #E2E8F0'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto'
        }}>
          <span style={{ fontSize: '2.5rem' }}>🏢</span>
        </div>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: '#2D3748',
          marginBottom: '1rem'
        }}>No Properties Available</h3>
        <p style={{
          fontSize: '1rem',
          color: '#718096',
          marginBottom: '2rem',
          maxWidth: '500px',
          margin: '0 auto 2rem auto',
          lineHeight: '1.6'
        }}>
          Property owners haven't listed any properties yet. Check back later for available properties to manage.
        </p>
        <button
          onClick={() => setActiveTab('my-properties')}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          Check My Properties
        </button>
      </div>
    </div>
  );

  const renderMyProperties = () => (
    <div style={{ padding: '2rem' }}>
      <h2 style={{
        fontSize: '1.8rem',
        fontWeight: '600',
        color: '#4A5568',
        marginBottom: '2rem'
      }}>My Properties</h2>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '3rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        textAlign: 'center',
        border: '1px solid #E2E8F0'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #48BB78 0%, #38A169 100%)',
          borderRadius: '15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto'
        }}>
          <span style={{ fontSize: '2.5rem' }}>📋</span>
        </div>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: '#2D3748',
          marginBottom: '1rem'
        }}>No Properties Selected</h3>
        <p style={{
          fontSize: '1rem',
          color: '#718096',
          marginBottom: '2rem',
          maxWidth: '500px',
          margin: '0 auto 2rem auto',
          lineHeight: '1.6'
        }}>
          You haven't selected any properties to manage yet. Browse available properties and start managing events.
        </p>
        <button
          onClick={() => setActiveTab('browse-properties')}
          style={{
            background: 'linear-gradient(135deg, #48BB78 0%, #38A169 100%)',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(72, 187, 120, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          Browse Properties
        </button>
      </div>
    </div>
  );

  const renderEventRequests = () => (
    <div style={{ padding: '2rem' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <div>
          <h2 style={{
            fontSize: '1.8rem',
            fontWeight: '600',
            color: '#4A5568',
            margin: '0 0 0.5rem 0'
          }}>Event Requests</h2>
          <p style={{
            fontSize: '1rem',
            color: '#718096',
            margin: '0'
          }}>Manage incoming event requests and bookings</p>
        </div>
      </div>

      {/* Request Status Tabs */}
      <div style={{
        display: 'flex',
        background: '#F7FAFC',
        borderRadius: '12px',
        padding: '0.5rem',
        marginBottom: '2rem',
        border: '1px solid #E2E8F0'
      }}>
        {['All Requests', 'Pending', 'Approved', 'Rejected'].map((status, index) => (
          <button
            key={status}
            style={{
              flex: '1',
              padding: '0.75rem 1rem',
              background: index === 1 ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
              color: index === 1 ? 'white' : '#4A5568',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (index !== 1) {
                e.target.style.background = 'rgba(102, 126, 234, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (index !== 1) {
                e.target.style.background = 'transparent';
              }
            }}
          >
            {status} ({index === 0 ? '0' : '0'})
          </button>
        ))}
      </div>

      {/* Empty State */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '4rem 3rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        textAlign: 'center',
        border: '1px solid #E2E8F0'
      }}>
        <div style={{
          width: '100px',
          height: '100px',
          background: 'linear-gradient(135deg, #4299E1 0%, #3182CE 100%)',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 2rem auto',
          boxShadow: '0 8px 25px rgba(66, 153, 225, 0.3)'
        }}>
          <span style={{ fontSize: '3rem' }}>📅</span>
        </div>
        <h3 style={{
          fontSize: '1.6rem',
          fontWeight: '600',
          color: '#2D3748',
          marginBottom: '1rem'
        }}>No Event Requests</h3>
        <p style={{
          fontSize: '1.1rem',
          color: '#718096',
          marginBottom: '2rem',
          maxWidth: '600px',
          margin: '0 auto 2rem auto',
          lineHeight: '1.6'
        }}>
          No event requests have been received yet. Once clients start requesting your services, they will appear here.
        </p>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem'
        }}>
          <button
            onClick={() => setActiveTab('browse-properties')}
            style={{
              background: 'linear-gradient(135deg, #4299E1 0%, #3182CE 100%)',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 10px 30px rgba(66, 153, 225, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Browse Properties
          </button>
        </div>
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div style={{ padding: '2rem' }}>
      <h2 style={{
        fontSize: '1.8rem',
        fontWeight: '600',
        color: '#4A5568',
        marginBottom: '2rem'
      }}>Earnings Overview</h2>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '3rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        textAlign: 'center',
        border: '1px solid #E2E8F0'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #F6AD55 0%, #ED8936 100%)',
          borderRadius: '15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto'
        }}>
          <span style={{ fontSize: '2.5rem' }}>💰</span>
        </div>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: '#2D3748',
          marginBottom: '1rem'
        }}>No Earnings Yet</h3>
        <p style={{
          fontSize: '1rem',
          color: '#718096',
          marginBottom: '2rem',
          maxWidth: '500px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          Start managing events to earn commissions. Your earnings will be displayed here once you complete your first booking.
        </p>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div style={{ padding: '2rem' }}>
      <h2 style={{
        fontSize: '1.8rem',
        fontWeight: '600',
        color: '#4A5568',
        marginBottom: '2rem'
      }}>Agency Profile</h2>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '2rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        border: '1px solid #E2E8F0'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ fontSize: '2rem', color: 'white' }}>🏢</span>
          </div>
          <div>
            <h3 style={{
              fontSize: '1.4rem',
              fontWeight: '600',
              color: '#2D3748',
              margin: '0 0 0.5rem 0'
            }}>Event Pro Agency</h3>
            <p style={{
              fontSize: '1rem',
              color: '#718096',
              margin: '0'
            }}>{localStorage.getItem('agencyEmail') || 'agency@eventify.com'}</p>
          </div>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem'
        }}>
          {[
            { label: 'Total Events', value: '0', icon: '🎉' },
            { label: 'Active Properties', value: '0', icon: '🏢' },
            { label: 'Total Earnings', value: '₹0', icon: '💰' },
            { label: 'Rating', value: '5.0', icon: '⭐' }
          ].map((stat) => (
            <div key={stat.label} style={{
              background: '#F7FAFC',
              padding: '1.5rem',
              borderRadius: '10px',
              textAlign: 'center',
              border: '1px solid #E2E8F0'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#2D3748',
                marginBottom: '0.25rem'
              }}>{stat.value}</div>
              <div style={{
                fontSize: '0.9rem',
                color: '#718096',
                fontWeight: '500'
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #E6FFFA 0%, #B2F5EA 100%)',
      fontFamily: '"Inter", sans-serif'
    }}>
      {/* Header */}
      <header style={{
        background: 'white',
        borderBottom: '2px solid #667eea',
        padding: '1rem 2rem',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              color: '#2D3748',
              margin: '0 0 0.25rem 0'
            }}>Agency Dashboard</h1>
            <p style={{
              fontSize: '0.9rem',
              color: '#718096',
              margin: '0'
            }}>Browse properties and manage your events</p>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#667eea'
            }}>
              <span style={{ fontSize: '1rem' }}>👋</span>
              <span style={{ fontSize: '1rem', fontWeight: '600' }}>
                Welcome, Event Pro Agency!
              </span>
            </div>
            <button
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(135deg, #FC8181 0%, #F56565 100%)',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 15px rgba(252, 129, 129, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 90px)' }}>
        {/* Sidebar Navigation */}
        <div style={{
          width: '280px',
          background: 'white',
          borderRight: '1px solid #E2E8F0',
          overflowY: 'auto'
        }}>
          {[
            { id: 'browse-properties', icon: '🏢', name: 'Browse Properties', desc: 'Available venues' },
            { id: 'my-properties', icon: '📋', name: 'My Properties', desc: 'Selected venues' },
            { id: 'event-requests', icon: '📅', name: 'Event Requests', desc: 'Manage bookings' },
            { id: 'earnings', icon: '💰', name: 'Earnings', desc: 'Commission tracking' },
            { id: 'profile', icon: '👤', name: 'Profile', desc: 'Agency details' }
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                padding: '1.5rem 2rem',
                cursor: 'pointer',
                borderLeft: activeTab === item.id ? '4px solid #667eea' : '4px solid transparent',
                background: activeTab === item.id ? 'rgba(102, 126, 234, 0.1)' : 'transparent',
                transition: 'all 0.3s ease',
                borderBottom: '1px solid #F7FAFC'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== item.id) {
                  e.target.style.background = 'rgba(102, 126, 234, 0.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== item.id) {
                  e.target.style.background = 'transparent';
                }
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                <div>
                  <div style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: activeTab === item.id ? '#667eea' : '#2D3748'
                  }}>{item.name}</div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: '#718096'
                  }}>{item.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={{
          flex: '1',
          overflow: 'auto',
          maxHeight: 'calc(100vh - 90px)'
        }}>
          {activeTab === 'browse-properties' && renderBrowseProperties()}
          {activeTab === 'my-properties' && renderMyProperties()}
          {activeTab === 'event-requests' && renderEventRequests()}
          {activeTab === 'earnings' && renderEarnings()}
          {activeTab === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  );
};

export default AgencyDashboard;
