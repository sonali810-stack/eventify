// src/pages/owner/OwnerDashboard.js (Updated - Remove Pay Managers, Separate Offers & Events)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateManagerModal, setShowCreateManagerModal] = useState(false);

  // Mock data
  const ownerStats = {
    totalProperties: 8,
    activeManagers: 3,
    monthlyRevenue: '₹2,45,000',
    totalBookings: 25
  };

  const managerAssignments = [
    {
      id: 1,
      managerName: 'Rajesh Kumar',
      managerId: 'MGR001',
      assignedProperties: [
        'Grand Palace Hall',
        'Royal Gardens',
        'City Convention Center'
      ],
      bookingsThisMonth: 15,
      commission: '₹35,000',
      status: 'active',
      joinDate: '2025-01-15',
      phoneNumber: '+91 9876543210'
    },
    {
      id: 2,
      managerName: 'Priya Sharma',
      managerId: 'MGR002',
      assignedProperties: [
        'Sunset Resort',
        'Garden View Hall'
      ],
      bookingsThisMonth: 8,
      commission: '₹22,000',
      status: 'active',
      joinDate: '2025-02-20',
      phoneNumber: '+91 8765432109'
    }
  ];

  const offers = [
    {
      id: 1,
      title: 'Diwali Special Package',
      discount: '25% Off',
      validTill: '2025-11-15',
      applicableProperties: 'All Properties',
      status: 'active'
    },
    {
      id: 2,
      title: 'Winter Wedding Deal',
      discount: '20% Off',
      validTill: '2025-12-31',
      applicableProperties: 'Wedding Venues Only',
      status: 'active'
    }
  ];

  const events = [
    {
      id: 1,
      title: 'New Year Gala 2026',
      date: '2025-12-31',
      venue: 'Grand Palace Hall',
      organizer: 'Owner',
      expectedGuests: 500,
      status: 'planning'
    },
    {
      id: 2,
      title: 'Business Summit 2025',
      date: '2025-11-25',
      venue: 'Modern Conference Hall',
      organizer: 'Owner',
      expectedGuests: 200,
      status: 'confirmed'
    }
  ];

  const properties = [
    {
      id: 1,
      name: 'Grand Palace Hall',
      location: 'Mumbai',
      capacity: 500,
      price: '₹50,000/day',
      status: 'active',
      manager: 'Rajesh Kumar',
      bookings: 12,
      rating: 4.8
    },
    {
      id: 2,
      name: 'Royal Gardens',
      location: 'Delhi',
      capacity: 300,
      price: '₹35,000/day',
      status: 'active',
      manager: 'Priya Sharma',
      bookings: 8,
      rating: 4.6
    },
    {
      id: 3,
      name: 'City Convention Center',
      location: 'Bangalore',
      capacity: 800,
      price: '₹75,000/day',
      status: 'active',
      manager: 'Rajesh Kumar',
      bookings: 15,
      rating: 4.9
    }
  ];

  const handleLogout = () => {
    navigate('/owner/login');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e6fffa 0%, #c6f6d5 100%)',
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
              }}>Owner Dashboard</h1>
              <p style={{
                color: '#718096',
                margin: '0'
              }}>Manage your properties, managers, and business</p>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <span style={{
                color: '#38a169',
                fontWeight: '600'
              }}>Welcome, Property Owner!</span>
              <button
                onClick={handleLogout}
                style={{
                  background: '#38a169',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#2f855a'}
                onMouseOut={(e) => e.target.style.background = '#38a169'}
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
        {/* Navigation Tabs - UPDATED (Removed Manager Payments, Separated Offers & Events) */}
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
              padding: '0 1.5rem',
              flexWrap: 'wrap'
            }}>
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'managers', label: 'Manager Management' },
                { id: 'offers', label: 'Offers' },
                { id: 'events', label: 'Events' },
                { id: 'properties', label: 'My Properties' },
                { id: 'profile', label: 'Profile & Security' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '1rem 0.5rem',
                    borderBottom: activeTab === tab.id ? '2px solid #38a169' : '2px solid transparent',
                    color: activeTab === tab.id ? '#38a169' : '#718096',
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
                    background: 'linear-gradient(135deg, #38a169, #48bb78)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>🏢</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Total Properties</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{ownerStats.totalProperties}</p>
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
                    <span style={{ fontSize: '1.5rem' }}>👥</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Active Managers</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{ownerStats.activeManagers}</p>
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
                    <span style={{ fontSize: '1.5rem' }}>💰</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Monthly Revenue</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{ownerStats.monthlyRevenue}</p>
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
                    background: 'linear-gradient(135deg, #805ad5, #9f7aea)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>📅</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Total Bookings</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{ownerStats.totalBookings}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions - UPDATED (Removed Pay Managers) */}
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
                  onClick={() => navigate('/owner/add-property')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #e6fffa, #c6f6d5)',
                    border: '2px solid #9ae6b4',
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
                  onClick={() => setShowCreateManagerModal(true)}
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
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👥</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Create Manager</p>
                </button>

                <button
                  onClick={() => setActiveTab('offers')}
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

        {/* Manager Management Tab */}
        {activeTab === 'managers' && (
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
              }}>Manager Management</h3>
              <button
                onClick={() => setShowCreateManagerModal(true)}
                style={{
                  background: '#38a169',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#2f855a'}
                onMouseOut={(e) => e.target.style.background = '#38a169'}
              >
                Create New Manager
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {managerAssignments.map((manager) => (
                <div key={manager.id} style={{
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
                      }}>{manager.managerName}</h4>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Manager ID: {manager.managerId}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Phone: {manager.phoneNumber}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Joined: {manager.joinDate}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{
                        background: '#c6f6d5',
                        color: '#2f855a',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {manager.status}
                      </span>
                      <p style={{
                        color: '#718096',
                        margin: '0.5rem 0 0 0'
                      }}>
                        Commission: <span style={{ fontWeight: 'bold', color: '#38a169' }}>{manager.commission}</span>
                      </p>
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '1rem' }}>
                    <h5 style={{
                      fontWeight: '600',
                      color: '#4a5568',
                      margin: '0 0 0.5rem 0'
                    }}>Assigned Properties:</h5>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {manager.assignedProperties.map((property, index) => (
                        <span key={index} style={{
                          background: '#bee3f8',
                          color: '#2b6cb0',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '20px',
                          fontSize: '0.8rem'
                        }}>
                          {property}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <p style={{ color: '#718096', margin: '0' }}>
                      Bookings this month: <span style={{ fontWeight: 'bold' }}>{manager.bookingsThisMonth}</span>
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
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
                        Edit Manager
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Offers Tab - SEPARATE SECTION */}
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
                background: '#38a169',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.background = '#2f855a'}
              onMouseOut={(e) => e.target.style.background = '#38a169'}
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
                      background: '#c6f6d5',
                      color: '#2f855a',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem'
                    }}>{offer.status}</span>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{
                      color: '#38a169',
                      fontWeight: 'bold',
                      fontSize: '1.5rem',
                      margin: '0 0 0.5rem 0'
                    }}>{offer.discount}</p>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Valid till: {offer.validTill}</p>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Applicable: {offer.applicableProperties}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{
                      flex: '1',
                      background: '#38a169',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}>Edit</button>
                    <button style={{
                      flex: '1',
                      background: '#e2e8f0',
                      color: '#4a5568',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Events Tab - SEPARATE SECTION */}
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
                background: '#38a169',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600'
              }}>Create New Event</button>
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
                      background: event.status === 'confirmed' ? '#c6f6d5' : '#fef3c7',
                      color: event.status === 'confirmed' ? '#2f855a' : '#92400e',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem'
                    }}>{event.status}</span>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Date: {event.date}</p>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Venue: {event.venue}</p>
                    <p style={{ color: '#718096', margin: '0.25rem 0' }}>Expected: {event.expectedGuests} guests</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{
                      flex: '1',
                      background: '#3182ce',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}>Edit</button>
                    <button style={{
                      flex: '1',
                      background: '#38a169',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}>View</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Properties Tab */}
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
              }}>My Properties</h3>
              <button
                onClick={() => navigate('/owner/add-property')}
                style={{
                  background: '#38a169',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#2f855a'}
                onMouseOut={(e) => e.target.style.background = '#38a169'}
              >
                Add New Property
              </button>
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
                        margin: '0 0 0.5rem 0'
                      }}>{property.name}</h4>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>📍 {property.location}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>👥 Capacity: {property.capacity}</p>
                    </div>
                    <span style={{
                      background: property.status === 'active' ? '#c6f6d5' : '#fed7d7',
                      color: property.status === 'active' ? '#2f855a' : '#c53030',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '600'
                    }}>
                      {property.status}
                    </span>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Price: <span style={{ fontWeight: 'bold', color: '#38a169' }}>{property.price}</span></p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Manager: <span style={{ fontWeight: 'bold' }}>{property.manager}</span></p>
                    </div>
                    <div>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Bookings: <span style={{ fontWeight: 'bold' }}>{property.bookings}</span></p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Rating: <span style={{ fontWeight: 'bold', color: '#d69e2e' }}>⭐ {property.rating}</span></p>
                    </div>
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
                      View Details
                    </button>
                    <button style={{
                      flex: '1',
                      background: '#38a169',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#2f855a'}
                    onMouseOut={(e) => e.target.style.background = '#38a169'}
                    >
                      Edit Property
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile & Security Tab */}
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
              }}>Profile & Security Settings</h3>
              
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
                  }}>Account Information</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ fontWeight: '600', color: '#2d3748', display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
                      <input 
                        type="text" 
                        defaultValue="Property Owner" 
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
                        defaultValue="owner@eventify.com" 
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
                    {/* Aadhar Verification Status */}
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
                
                <div>
                  <h4 style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: '#4a5568',
                    marginBottom: '1rem'
                  }}>Security Settings</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button style={{
                      background: '#38a169',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}>
                      Change Password
                    </button>
                    <button style={{
                      background: '#3182ce',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}>
                      Enable Two-Factor Authentication
                    </button>
                    <button style={{
                      background: '#d69e2e',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}>
                      Download Account Data
                    </button>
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
                  background: '#38a169',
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

export default OwnerDashboard;
