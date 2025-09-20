// src/pages/manager/ManagerDashboard.js (Complete Updated Code)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const managerStats = {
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
      organizer: 'Manager',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'New Year Party',
      date: '2025-12-31',
      venue: 'Royal Gardens',
      organizer: 'Manager',
      status: 'planning'
    }
  ];

  // Assigned Properties (Read-Only for Manager)
  const properties = [
    {
      id: 1,
      name: 'Grand Palace Hall',
      location: 'Mumbai',
      capacity: 500,
      price: '₹50,000/day',
      status: 'active',
      bookings: 12,
      rating: 4.8,
      assignedDate: '2025-01-15',
      ownerName: 'Mr. Rajesh Gupta'
    },
    {
      id: 2,
      name: 'Royal Gardens',
      location: 'Delhi',
      capacity: 300,
      price: '₹35,000/day',
      status: 'active',
      bookings: 8,
      rating: 4.6,
      assignedDate: '2025-02-10',
      ownerName: 'Mrs. Priya Sharma'
    },
    {
      id: 3,
      name: 'City Convention Center',
      location: 'Bangalore',
      capacity: 800,
      price: '₹75,000/day',
      status: 'active',
      bookings: 15,
      rating: 4.9,
      assignedDate: '2025-01-20',
      ownerName: 'Mr. Amit Kumar'
    }
  ];

  const handleLogout = () => {
    navigate('/manager/login');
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
            </div>

            {/* Quick Actions - WITHOUT Add New Venue */}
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
              </div>
            </div>
          </div>
        )}

        {/* Today's Bookings Tab */}
        {activeTab === 'bookings' && (
          <div>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              color: '#2d3748',
              marginBottom: '1.5rem'
            }}>Today's Bookings</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {todaysBookings.map((booking) => (
                <div key={booking.id} style={{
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
                    <div>
                      <h4 style={{
                        fontWeight: 'bold',
                        color: '#2d3748',
                        fontSize: '1.1rem',
                        margin: '0 0 0.5rem 0'
                      }}>{booking.venue}</h4>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Customer: {booking.customer}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Time: {booking.time}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Event: {booking.eventType}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{
                        background: booking.status === 'confirmed' ? '#d1fae5' : '#fef3c7',
                        color: booking.status === 'confirmed' ? '#065f46' : '#92400e',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                  
                  <div style={{
                    display: 'flex',
                    gap: '0.5rem',
                    justifyContent: 'flex-end'
                  }}>
                    <button style={{
                      background: '#3182ce',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#2c5282'}
                    onMouseOut={(e) => e.target.style.background = '#3182ce'}
                    >
                      View Details
                    </button>
                    {booking.status === 'pending' && (
                      <button style={{
                        background: '#10b981',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.target.style.background = '#059669'}
                      onMouseOut={(e) => e.target.style.background = '#10b981'}
                      >
                        Confirm
                      </button>
                    )}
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
              }}>Active Offers</h3>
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
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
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
                      background: '#d1fae5',
                      color: '#065f46',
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
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Properties: {offer.properties.join(', ')}</p>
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
              }}>Upcoming Events</h3>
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
                Organize New Event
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
                    alignItems: 'flex-start',
                    marginBottom: '1rem'
                  }}>
                    <h4 style={{
                      fontWeight: 'bold',
                      color: '#2d3748',
                      margin: '0'
                    }}>{event.title}</h4>
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      background: event.status === 'upcoming' ? '#d1fae5' : '#fef3c7',
                      color: event.status === 'upcoming' ? '#065f46' : '#92400e'
                    }}>
                      {event.status}
                    </span>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Date: {event.date}</p>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Venue: {event.venue}</p>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Organizer: {event.organizer}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{
                      flex: '1',
                      background: '#3182ce',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#2c5282'}
                    onMouseOut={(e) => e.target.style.background = '#3182ce'}
                    >
                      Edit Event
                    </button>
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
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Properties Tab - UPDATED to show only ASSIGNED properties (read-only) */}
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

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '1.5rem'
            }}>
              {properties.map((property) => (
                <div key={property.id} style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  padding: '1.5rem',
                  border: '2px solid #e0c3fc' // Purple border to show it's assigned
                }}>
                  {/* Assigned Badge */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.5rem'
                      }}>
                        <h4 style={{
                          fontWeight: 'bold',
                          color: '#2d3748',
                          margin: '0'
                        }}>{property.name}</h4>
                        <span style={{
                          background: '#f3e7ff',
                          color: '#805ad5',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '12px',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}>
                          ASSIGNED
                        </span>
                      </div>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>📍 {property.location}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>👥 Capacity: {property.capacity}</p>
                    </div>
                    <span style={{
                      background: property.status === 'active' ? '#d1fae5' : '#fed7d7',
                      color: property.status === 'active' ? '#065f46' : '#c53030',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '600'
                    }}>
                      {property.status}
                    </span>
                  </div>

                  {/* Property Details */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>
                        Price: <span style={{ fontWeight: 'bold', color: '#805ad5' }}>{property.price}</span>
                      </p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>
                        Your Bookings: <span style={{ fontWeight: 'bold', color: '#10b981' }}>{property.bookings}</span>
                      </p>
                    </div>
                    <div>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>
                        Rating: <span style={{ fontWeight: 'bold', color: '#d69e2e' }}>⭐ {property.rating}</span>
                      </p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>
                        Status: <span style={{ fontWeight: 'bold', color: property.status === 'active' ? '#10b981' : '#e53e3e' }}>
                          {property.status === 'active' ? 'Available' : 'Unavailable'}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Manager Controls */}
                  <div style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <h5 style={{
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      color: '#4a5568',
                      margin: '0 0 0.5rem 0'
                    }}>Manager Controls:</h5>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '0.5rem',
                      fontSize: '0.85rem',
                      color: '#718096'
                    }}>
                      <span>• Handle Bookings</span>
                      <span>• Manage Events</span>
                      <span>• Customer Support</span>
                      <span>• Property Maintenance</span>
                    </div>
                  </div>

                  {/* Action Buttons - Read Only */}
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{
                      flex: '1',
                      background: '#3182ce',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#2c5282'}
                    onMouseOut={(e) => e.target.style.background = '#3182ce'}
                    >
                      📊 View Analytics
                    </button>
                    <button style={{
                      flex: '1',
                      background: '#805ad5',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#6b46c1'}
                    onMouseOut={(e) => e.target.style.background = '#805ad5'}
                    >
                      📅 Manage Bookings
                    </button>
                  </div>

                  {/* Owner Contact Info */}
                  <div style={{
                    marginTop: '1rem',
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #e6fffa, #c6f6d5)',
                    borderRadius: '8px',
                    border: '1px solid #9ae6b4'
                  }}>
                    <p style={{
                      fontSize: '0.8rem',
                      color: '#2d3748',
                      margin: '0 0 0.25rem 0',
                      fontWeight: '600'
                    }}>
                      Property Owner: <span style={{ color: '#38a169' }}>{property.ownerName}</span>
                    </p>
                    <p style={{
                      fontSize: '0.75rem',
                      color: '#4a5568',
                      margin: '0'
                    }}>
                      Assigned on: {property.assignedDate} • Contact for property changes
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State - if no properties assigned */}
            {properties.length === 0 && (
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
                }}>No Properties Assigned</h3>
                <p style={{
                  color: '#718096',
                  fontSize: '1.1rem',
                  marginBottom: '1.5rem'
                }}>
                  Contact a property owner to get assigned to manage their venues
                </p>
                <div style={{
                  background: '#f3e7ff',
                  border: '1px solid #d6bcfa',
                  borderRadius: '8px',
                  padding: '1rem',
                  color: '#805ad5',
                  fontWeight: '600'
                }}>
                  💡 Tip: Property owners can assign you to their venues from their dashboard
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagerDashboard;
