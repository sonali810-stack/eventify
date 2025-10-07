// src/pages/agency/AgencyDashboard.js (Complete Final Version)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AgencyDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('browse');

  // Empty arrays - no data initially
  const availableProperties = [];
  const myProperties = [];

  // All stats are 0 - INCLUDING EVENT REQUESTS
  const agencyStats = {
    totalPropertiesManaged: 0,
    monthlyEarnings: '₹0',
    upcomingEvents: 0,
    completedEvents: 0,
    pendingEventRequests: 0  // EVENT REQUESTS STAT
  };

  const handleLogout = () => {
    navigate('/agency/login');
  };

  const handleApplyToManage = (propertyId) => {
    alert(`Application sent to property owner! They will review and respond soon.`);
  };

  const handleTabClick = (tabId) => {
    if (tabId === 'event-requests') {
      navigate('/agency/event-requests');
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
              }}>Agency Dashboard</h1>
              <p style={{
                color: '#718096',
                margin: '0'
              }}>Browse properties and manage your events</p>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <span style={{
                color: '#805ad5',
                fontWeight: '600'
              }}>Welcome, Event Pro Agency!</span>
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
        {/* Navigation Tabs */}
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
                { id: 'browse', label: 'Browse Properties' },
                { id: 'my-properties', label: 'My Properties' },
                { id: 'earnings', label: 'Earnings' },
                { id: 'event-requests', label: 'Event Requests' },
                { id: 'profile', label: 'Profile' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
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

        {/* Browse Properties Tab - EMPTY STATE */}
        {activeTab === 'browse' && (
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
              }}>Available Properties</h3>
              <div style={{
                background: '#f3e7ff',
                color: '#805ad5',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                border: '1px solid #d6bcfa'
              }}>
                🎯 Choose Based on Commission
              </div>
            </div>

            {/* Empty State */}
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
              }}>No Properties Available</h3>
              <p style={{
                color: '#718096',
                fontSize: '1.1rem',
                marginBottom: '2rem'
              }}>
                Property owners haven't listed any properties yet. Check back later for available properties to manage.
              </p>
              <button
                onClick={() => setActiveTab('my-properties')}
                style={{
                  background: '#805ad5',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem'
                }}
              >
                Check My Properties
              </button>
            </div>
          </div>
        )}

        {/* My Properties Tab - EMPTY STATE WITH 5 STAT CARDS (ALL 0s) */}
        {activeTab === 'my-properties' && (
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
              }}>My Managed Properties</h3>
            </div>

            {/* Stats Cards - ALL ZEROS INCLUDING EVENT REQUESTS */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {/* Properties Managed */}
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
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Properties Managed</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agencyStats.totalPropertiesManaged}</p>
                  </div>
                </div>
              </div>

              {/* Monthly Earnings */}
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
                    <span style={{ fontSize: '1.5rem' }}>💰</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Monthly Earnings</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agencyStats.monthlyEarnings}</p>
                  </div>
                </div>
              </div>

              {/* Upcoming Events */}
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
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Upcoming Events</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agencyStats.upcomingEvents}</p>
                  </div>
                </div>
              </div>

              {/* Completed Events */}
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
                    <span style={{ fontSize: '1.5rem' }}>✅</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Completed Events</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agencyStats.completedEvents}</p>
                  </div>
                </div>
              </div>

              {/* EVENT REQUESTS CARD - CLICKABLE AND SHOWING 0 */}
              <div 
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => handleTabClick('event-requests')}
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
                    <span style={{ fontSize: '1.5rem' }}>📬</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Event Requests</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agencyStats.pendingEventRequests}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Empty State */}
            <div style={{
              textAlign: 'center',
              padding: '3rem',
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
              }}>No Properties Yet</h3>
              <p style={{
                color: '#718096',
                fontSize: '1.1rem',
                marginBottom: '1.5rem'
              }}>
                Browse available properties and apply to manage them
              </p>
              <button
                onClick={() => setActiveTab('browse')}
                style={{
                  background: '#805ad5',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem'
                }}
              >
                Browse Properties
              </button>
            </div>
          </div>
        )}

        {/* Earnings Tab - ZERO EARNINGS */}
        {activeTab === 'earnings' && (
          <div>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              color: '#2d3748',
              marginBottom: '1.5rem'
            }}>Earnings Overview</h3>
            
            <div style={{
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: '#10b981',
                margin: '0 0 1rem 0'
              }}>₹0</h2>
              <p style={{
                color: '#718096',
                fontSize: '1.1rem',
                marginBottom: '2rem'
              }}>Total Earnings This Month</p>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '2rem',
                marginTop: '2rem'
              }}>
                <div>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#805ad5'
                  }}>₹0</div>
                  <div style={{
                    fontSize: '0.9rem',
                    color: '#718096'
                  }}>Last Month</div>
                </div>
                <div>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#3182ce'
                  }}>0%</div>
                  <div style={{
                    fontSize: '0.9rem',
                    color: '#718096'
                  }}>Growth</div>
                </div>
                <div>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#f59e0b'
                  }}>₹0</div>
                  <div style={{
                    fontSize: '0.9rem',
                    color: '#718096'
                  }}>Projected Next Month</div>
                </div>
              </div>

              <p style={{
                color: '#9ca3af',
                fontSize: '1rem',
                marginTop: '2rem',
                fontStyle: 'italic'
              }}>
                Start managing properties to earn commissions and see your earnings here.
              </p>
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div>
            <div style={{
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              padding: '2rem'
            }}>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#2d3748',
                marginBottom: '2rem'
              }}>Agency Profile</h3>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '3rem'
              }}>
                <div>
                  <h4 style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: '#4a5568',
                    marginBottom: '1rem'
                  }}>Agency Information</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ fontWeight: '600', color: '#2d3748', display: 'block', marginBottom: '0.5rem' }}>Agency Name</label>
                      <input 
                        type="text" 
                        defaultValue="Event Pro Agency" 
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ fontWeight: '600', color: '#2d3748', display: 'block', marginBottom: '0.5rem' }}>Contact Person</label>
                      <input 
                        type="text" 
                        defaultValue="John Doe" 
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ fontWeight: '600', color: '#2d3748', display: 'block', marginBottom: '0.5rem' }}>Email</label>
                      <input 
                        type="email" 
                        defaultValue="agency@eventpro.com" 
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ fontWeight: '600', color: '#2d3748', display: 'block', marginBottom: '0.5rem' }}>Phone</label>
                      <input 
                        type="tel" 
                        defaultValue="+91 9876543210" 
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px'
                        }}
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: '#4a5568',
                    marginBottom: '1rem'
                  }}>Business Details</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ fontWeight: '600', color: '#2d3748', display: 'block', marginBottom: '0.5rem' }}>Experience</label>
                      <select style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }}>
                        <option>2-5 years</option>
                        <option>6-10 years</option>
                        <option>10+ years</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontWeight: '600', color: '#2d3748', display: 'block', marginBottom: '0.5rem' }}>Specialization</label>
                      <div style={{ 
                        padding: '0.75rem',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        background: '#f8fafc'
                      }}>
                        <p style={{ margin: '0', color: '#4a5568' }}>Wedding Events, Corporate Events, Birthday Parties</p>
                      </div>
                    </div>
                    <div>
                      <label style={{ fontWeight: '600', color: '#2d3748', display: 'block', marginBottom: '0.5rem' }}>Aadhar Verification</label>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.75rem',
                        border: '1px solid #c6f6d5',
                        borderRadius: '8px',
                        background: '#f0fdf4'
                      }}>
                        <span style={{ fontSize: '1.2rem' }}>✅</span>
                        <span style={{ color: '#2f855a', fontWeight: '600' }}>Verified</span>
                        <span style={{ color: '#4a5568', fontSize: '0.9rem' }}>• XXXX-XXXX-1234</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div style={{
                marginTop: '2rem',
                paddingTop: '2rem',
                borderTop: '1px solid #e2e8f0',
                textAlign: 'center'
              }}>
                <button style={{
                  background: '#805ad5',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1.1rem'
                }}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgencyDashboard;
