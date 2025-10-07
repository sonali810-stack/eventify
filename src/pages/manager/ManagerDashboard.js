// src/pages/manager/ManagerDashboard.js (Complete Updated Version - Added Event Management)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data - ALL ZEROS
  const managerStats = {
    totalProperties: 0,
    activeBookings: 0,
    todaysBookings: 0,
    monthlyBookings: 0,
    pendingEventNotifications: 0  // NEW STAT FOR EVENT MANAGEMENT
  };

  // Empty arrays
  const todaysBookings = [];
  const offers = [];
  const events = [];
  
  // Empty properties array - will show empty state
  const properties = [];

  const handleLogout = () => {
    navigate('/manager/login');
  };

  const handleTabClick = (tabId) => {
    if (tabId === 'event-management') {
      navigate('/manager/events');
    } else {
      setActiveTab(tabId);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f3e7ff 0%, #e0c3fc 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        background: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 0'
          }}>
            <div>
              <h1 style={{
                fontSize: '1.8rem',
                fontWeight: 'bold',
                color: '#2d3748',
                margin: '0 0 0.25rem 0'
              }}>Manager Dashboard</h1>
              <p style={{
                color: '#718096',
                margin: '0'
              }}>Manage your properties and bookings</p>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <span style={{
                color: '#805ad5',
                fontWeight: '600'
              }}>Welcome, Manager!</span>
              <button
                onClick={handleLogout}
                style={{
                  background: '#805ad5',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#6b46c1'}
                onMouseOut={(e) => e.target.style.background = '#805ad5'}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem'
      }}>
        {/* Navigation Tabs - ADDED EVENT MANAGEMENT */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          marginBottom: '2rem'
        }}>
          <div style={{
            borderBottom: '1px solid #e2e8f0'
          }}>
            <nav style={{
              display: 'flex',
              padding: '0 1.5rem'
            }}>
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'bookings', label: "Today's Bookings" },
                { id: 'offers', label: 'Offers' },
                { id: 'events', label: 'Events' },
                { id: 'properties', label: 'Properties' },
                { id: 'event-management', label: 'Event Management' }  // NEW TAB
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => tab.id === 'event-management' ? handleTabClick(tab.id) : setActiveTab(tab.id)}
                  style={{
                    padding: '1rem 0.5rem',
                    borderBottom: activeTab === tab.id ? '2px solid #805ad5' : '2px solid transparent',
                    color: activeTab === tab.id ? '#805ad5' : '#718096',
                    background: 'none',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    marginRight: '1.5rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    if (activeTab !== tab.id) {
                      e.target.style.color = '#4a5568';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (activeTab !== tab.id) {
                      e.target.style.color = '#718096';
                    }
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Overview Tab - ADDED 5TH STAT CARD */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats Cards - ALL ZEROS + NEW EVENT MANAGEMENT CARD */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                padding: '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #805ad5, #9f7aea)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>🏢</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Total Properties</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{managerStats.totalProperties}</p>
                  </div>
                </div>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                padding: '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #3182ce, #4299e1)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>📅</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Active Bookings</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{managerStats.activeBookings}</p>
                  </div>
                </div>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                padding: '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #10b981, #34d399)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>📊</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Today's Bookings</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{managerStats.todaysBookings}</p>
                  </div>
                </div>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                padding: '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>📈</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Monthly Bookings</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{managerStats.monthlyBookings}</p>
                  </div>
                </div>
              </div>

              {/* NEW EVENT MANAGEMENT CARD - CLICKABLE AND SHOWING 0 */}
              <div 
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => handleTabClick('event-management')}
                onMouseOver={(e) => {
                  e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #ef4444, #f87171)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>🎪</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Event Notifications</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{managerStats.pendingEventNotifications}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions - ADDED EVENT MANAGEMENT BUTTON */}
            <div style={{
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              padding: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: '#2d3748'
              }}>Quick Actions</h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem'
              }}>
                <button
                  onClick={() => setActiveTab('bookings')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
                    border: '2px solid #93c5fd',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📅</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>View Bookings</p>
                </button>

                <button
                  onClick={() => setActiveTab('offers')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
                    border: '2px solid #6ee7b7',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎯</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Manage Offers</p>
                </button>

                <button
                  onClick={() => setActiveTab('events')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                    border: '2px solid #fcd34d',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎉</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Organize Events</p>
                </button>

                {/* NEW EVENT MANAGEMENT QUICK ACTION */}
                <button
                  onClick={() => handleTabClick('event-management')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #f3e8ff, #e9d5ff)',
                    border: '2px solid #c4b5fd',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎪</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Event Management</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Today's Bookings Tab - EMPTY STATE */}
        {activeTab === 'bookings' && (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📅</div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#2d3748',
              marginBottom: '0.5rem'
            }}>No Bookings Today</h3>
            <p style={{
              color: '#718096',
              fontSize: '1.1rem',
              marginBottom: '2rem'
            }}>
              All bookings will appear here once you start managing properties.
            </p>
            <p style={{
              color: '#9ca3af',
              fontSize: '0.9rem',
              fontStyle: 'italic'
            }}>
              Contact your property owner to get started with property assignments.
            </p>
          </div>
        )}

        {/* Offers Tab - EMPTY STATE */}
        {activeTab === 'offers' && (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎯</div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#2d3748',
              marginBottom: '0.5rem'
            }}>No Offers Created</h3>
            <p style={{
              color: '#718096',
              fontSize: '1.1rem',
              marginBottom: '2rem'
            }}>
              Create offers to attract more customers to your managed properties.
            </p>
            <p style={{
              color: '#9ca3af',
              fontSize: '0.9rem',
              fontStyle: 'italic'
            }}>
              Contact your property owner to get started with property assignments.
            </p>
          </div>
        )}

        {/* Events Tab - EMPTY STATE */}
        {activeTab === 'events' && (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#2d3748',
              marginBottom: '0.5rem'
            }}>No Events Scheduled</h3>
            <p style={{
              color: '#718096',
              fontSize: '1.1rem',
              marginBottom: '2rem'
            }}>
              Organize events at your managed properties to increase bookings.
            </p>
            <p style={{
              color: '#9ca3af',
              fontSize: '0.9rem',
              fontStyle: 'italic'
            }}>
              Contact your property owner to get started with property assignments.
            </p>
          </div>
        )}

        {/* Properties Tab - EMPTY STATE (NO VIEW ANALYTICS BUTTON) */}
        {activeTab === 'properties' && (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: 'bold',
                color: '#2d3748',
                margin: '0'
              }}>My Assigned Properties</h3>
              <div style={{
                background: '#fef5e7',
                color: '#92400e',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                border: '1px solid #f6ad55'
              }}>
                📋 Read Only Access
              </div>
            </div>

            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '1rem',
              marginBottom: '1.5rem'
            }}>
              <p style={{
                color: '#4a5568',
                margin: '0',
                fontSize: '0.95rem'
              }}>
                <strong>Note:</strong> These properties have been assigned to you by the property owner. 
                You can view details but cannot edit property information. Contact the property owner for any changes.
              </p>
            </div>

            {/* Empty State - No properties assigned */}
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏢</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>No Properties Assigned</h3>
              <p style={{
                color: '#718096',
                fontSize: '1.1rem',
                marginBottom: '2rem'
              }}>
                Contact a property owner to get assigned to manage their venues
              </p>
              <div style={{
                background: '#f3e7ff',
                border: '1px solid #d6bcfa',
                borderRadius: '8px',
                padding: '1rem',
                color: '#805ad5',
                fontWeight: '600',
                maxWidth: '500px',
                margin: '0 auto'
              }}>
                💡 Tip: Property owners can assign you to their venues from their dashboard
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagerDashboard;
