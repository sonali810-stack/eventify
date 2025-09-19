// src/pages/manager/AgentDashboard.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AgentDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const agentStats = {
    totalProperties: 12,
    activeBookings: 8,
    todaysBookings: 3,
    monthlyBookings: 45
  };

  const todaysBookings = [
    {
      id: 1,
      venue: 'Grand Palace Hall',
      customer: 'Rahul Sharma',
      time: '10:00 AM - 6:00 PM',
      eventType: 'Wedding',
      status: 'confirmed'
    },
    {
      id: 2,
      venue: 'Royal Gardens',
      customer: 'Priya Singh',
      time: '7:00 PM - 11:00 PM',
      eventType: 'Birthday Party',
      status: 'confirmed'
    },
    {
      id: 3,
      venue: 'City Convention Center',
      customer: 'Amit Kumar',
      time: '2:00 PM - 10:00 PM',
      eventType: 'Corporate Event',
      status: 'pending'
    }
  ];

  const offers = [
    {
      id: 1,
      title: 'Wedding Season Special',
      discount: '20% Off',
      validTill: '2025-12-31',
      properties: ['Grand Palace Hall', 'Royal Gardens'],
      status: 'active'
    },
    {
      id: 2,
      title: 'Corporate Package',
      discount: '15% Off',
      validTill: '2025-10-30',
      properties: ['City Convention Center'],
      status: 'active'
    }
  ];

  const events = [
    {
      id: 1,
      title: 'Diwali Celebration 2025',
      date: '2025-11-01',
      venue: 'Grand Palace Hall',
      organizer: 'Agent',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'New Year Party',
      date: '2025-12-31',
      venue: 'Royal Gardens',
      organizer: 'Agent',
      status: 'planning'
    }
  ];

  const handleLogout = () => {
    navigate('/agent/login');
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
              }}>Agent Dashboard</h1>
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
              }}>Welcome, Agent!</span>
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
                { id: 'overview', label: 'Overview' },
                { id: 'bookings', label: "Today's Bookings" },
                { id: 'offers', label: 'Offers' },
                { id: 'events', label: 'Events' },
                { id: 'properties', label: 'Properties' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '1rem 0.5rem',
                    borderBottom: activeTab === tab.id ? '2px solid #805ad5' : '2px solid transparent',
                    color: activeTab === tab.id ? '#805ad5' : '#718096',
                    background: 'none',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    marginRight: '2rem',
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

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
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
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agentStats.totalProperties}</p>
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
                    background: 'linear-gradient(135deg, #38a169, #48bb78)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>📅</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Active Bookings</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agentStats.activeBookings}</p>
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
                    <span style={{ fontSize: '1.5rem' }}>⏰</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Today's Bookings</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agentStats.todaysBookings}</p>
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
                    background: 'linear-gradient(135deg, #d69e2e, #ed8936)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>✅</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Monthly Bookings</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{agentStats.monthlyBookings}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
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
                  onClick={() => navigate('/agent/add-venue')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #f3e7ff, #e0c3fc)',
                    border: '2px solid #d6bcfa',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🏢</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Add Property</p>
                </button>

                <button
                  onClick={() => setActiveTab('offers')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)',
                    border: '2px solid #86efac',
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
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎉</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Organize Events</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Today's Bookings Tab */}
        {activeTab === 'bookings' && (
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
            }}>Today's Bookings Schedule</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {todaysBookings.map((booking) => (
                <div key={booking.id} style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '1rem'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start'
                  }}>
                    <div>
                      <h4 style={{
                        fontWeight: 'bold',
                        color: '#2d3748',
                        margin: '0 0 0.5rem 0'
                      }}>{booking.venue}</h4>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Customer: {booking.customer}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Event: {booking.eventType}</p>
                      <p style={{ color: '#805ad5', fontWeight: '600', margin: '0.25rem 0' }}>Time: {booking.time}</p>
                    </div>
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      background: booking.status === 'confirmed' ? '#c6f6d5' : '#fed7d7',
                      color: booking.status === 'confirmed' ? '#2f855a' : '#c53030'
                    }}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Offers Tab */}
        {activeTab === 'offers' && (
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
              }}>Manage Offers</h3>
              <button style={{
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
                Create New Offer
              </button>
            </div>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              {offers.map((offer) => (
                <div key={offer.id} style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  padding: '1.5rem'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '1rem'
                  }}>
                    <h4 style={{
                      fontWeight: 'bold',
                      color: '#2d3748',
                      margin: '0'
                    }}>{offer.title}</h4>
                    <span style={{
                      background: '#c6f6d5',
                      color: '#2f855a',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem'
                    }}>{offer.status}</span>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{
                      color: '#805ad5',
                      fontWeight: 'bold',
                      fontSize: '1.5rem',
                      margin: '0 0 0.5rem 0'
                    }}>{offer.discount}</p>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Valid till: {offer.validTill}</p>
                    <div>
                      <p style={{
                        fontSize: '0.9rem',
                        color: '#a0aec0',
                        margin: '0.5rem 0 0.25rem 0'
                      }}>Applied to:</p>
                      <div>
                        {offer.properties.map((property, index) => (
                          <span key={index} style={{
                            display: 'inline-block',
                            background: '#f7fafc',
                            color: '#4a5568',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            marginRight: '0.5rem',
                            marginBottom: '0.25rem'
                          }}>
                            {property}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{
                      flex: '1',
                      background: '#805ad5',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#6b46c1'}
                    onMouseOut={(e) => e.target.style.background = '#805ad5'}
                    >
                      Edit
                    </button>
                    <button style={{
                      flex: '1',
                      background: '#e2e8f0',
                      color: '#4a5568',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#cbd5e0'}
                    onMouseOut={(e) => e.target.style.background = '#e2e8f0'}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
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
              }}>Organize Events</h3>
              <button style={{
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
                Create New Event
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {events.map((event) => (
                <div key={event.id} style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  padding: '1.5rem'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start'
                  }}>
                    <div>
                      <h4 style={{
                        fontWeight: 'bold',
                        color: '#2d3748',
                        margin: '0 0 0.5rem 0'
                      }}>{event.title}</h4>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Date: {event.date}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Venue: {event.venue}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Organizer: {event.organizer}</p>
                    </div>
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      background: event.status === 'upcoming' ? '#bee3f8' : '#fed7d7',
                      color: event.status === 'upcoming' ? '#2b6cb0' : '#c53030'
                    }}>
                      {event.status}
                    </span>
                  </div>
                  <div style={{
                    marginTop: '1rem',
                    display: 'flex',
                    gap: '0.5rem'
                  }}>
                    <button style={{
                      background: '#805ad5',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#6b46c1'}
                    onMouseOut={(e) => e.target.style.background = '#805ad5'}
                    >
                      Edit Event
                    </button>
                    <button style={{
                      background: '#38a169',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#2f855a'}
                    onMouseOut={(e) => e.target.style.background = '#38a169'}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Properties Tab */}
        {activeTab === 'properties' && (
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            padding: '1.5rem'
          }}>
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
              }}>My Properties</h3>
              <button
                onClick={() => navigate('/agent/add-venue')}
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
                Add New Property
              </button>
            </div>
            <p style={{
              color: '#718096',
              textAlign: 'center',
              padding: '2rem 0'
            }}>Click "Add New Property" to manage your venues and upload property images.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentDashboard;
