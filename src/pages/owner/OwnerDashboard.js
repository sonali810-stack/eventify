// src/pages/owner/OwnerDashboard.js (COMPLETE VERSION)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateAgentModal, setShowCreateAgentModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);

  // Mock data
  const ownerStats = {
    totalProperties: 8,
    activeAgents: 3,
    monthlyRevenue: '₹2,45,000',
    totalBookings: 25
  };

  const agentAssignments = [
    {
      id: 1,
      agentName: 'Rajesh Kumar',
      agentId: 'AGT001',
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
      agentName: 'Priya Sharma',
      agentId: 'AGT002',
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
      agent: 'Rajesh Kumar',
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
      agent: 'Priya Sharma',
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
      agent: 'Rajesh Kumar',
      bookings: 15,
      rating: 4.9
    }
  ];

  const handleLogout = () => {
    navigate('/owner/login');
  };

  const handlePayAgent = (agent) => {
    setSelectedAgent(agent);
    setShowPaymentModal(true);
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
              }}>Manage your properties, agents, and business</p>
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
              padding: '0 1.5rem',
              flexWrap: 'wrap'
            }}>
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'agents', label: 'Agent Management' },
                { id: 'payments', label: 'Agent Payments' },
                { id: 'offers', label: 'Offers & Events' },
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
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Active Agents</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{ownerStats.activeAgents}</p>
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
                  onClick={() => setShowCreateAgentModal(true)}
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
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Create Agent</p>
                </button>

                <button
                  onClick={() => setActiveTab('payments')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #fef5e7, #fed7aa)',
                    border: '2px solid #fbbf24',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💳</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Pay Agents</p>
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
              </div>
            </div>
          </div>
        )}

        {/* Agent Management Tab */}
        {activeTab === 'agents' && (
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
              }}>Agent Management</h3>
              <button
                onClick={() => setShowCreateAgentModal(true)}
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
                Create New Agent
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {agentAssignments.map((agent) => (
                <div key={agent.id} style={{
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
                      }}>{agent.agentName}</h4>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Agent ID: {agent.agentId}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Phone: {agent.phoneNumber}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Joined: {agent.joinDate}</p>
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
                        {agent.status}
                      </span>
                      <p style={{
                        color: '#718096',
                        margin: '0.5rem 0 0 0'
                      }}>
                        Commission: <span style={{ fontWeight: 'bold', color: '#38a169' }}>{agent.commission}</span>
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
                      {agent.assignedProperties.map((property, index) => (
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
                      Bookings this month: <span style={{ fontWeight: 'bold' }}>{agent.bookingsThisMonth}</span>
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => handlePayAgent(agent)}
                        style={{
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
                        Pay Commission
                      </button>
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
                        Edit Agent
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Agent Payments Tab */}
        {activeTab === 'payments' && (
          <div>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              color: '#2d3748',
              marginBottom: '1.5rem'
            }}>Agent Payments</h3>
            
            <div style={{
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              padding: '1.5rem'
            }}>
              <h4 style={{
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: '#2d3748'
              }}>Pending Commission Payments</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {agentAssignments.map((agent) => (
                  <div key={agent.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}>
                    <div>
                      <h5 style={{
                        fontWeight: '600',
                        color: '#2d3748',
                        margin: '0 0 0.5rem 0'
                      }}>{agent.agentName}</h5>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Agent ID: {agent.agentId}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>
                        Bookings: {agent.bookingsThisMonth} | Commission: <span style={{ fontWeight: 'bold', color: '#38a169' }}>{agent.commission}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => handlePayAgent(agent)}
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
                      Pay Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Offers & Events Tab */}
        {activeTab === 'offers' && (
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '2rem'
            }}>
              {/* Offers Section */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem'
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
                    padding: '0.5rem 1rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.background = '#2f855a'}
                  onMouseOut={(e) => e.target.style.background = '#38a169'}
                  >
                    Create Offer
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
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#2f855a'}
                        onMouseOut={(e) => e.target.style.background = '#38a169'}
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

              {/* Events Section */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <h3 style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: '#2d3748',
                    margin: '0'
                  }}>Upcoming Events</h3>
                  <button style={{
                    background: '#3182ce',
                    color: 'white',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.background = '#2c5282'}
                  onMouseOut={(e) => e.target.style.background = '#3182ce'}
                  >
                    Organize Event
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
                          background: event.status === 'confirmed' ? '#c6f6d5' : '#fed7d7',
                          color: event.status === 'confirmed' ? '#2f855a' : '#c53030'
                        }}>
                          {event.status}
                        </span>
                      </div>
                      <div style={{ marginBottom: '1rem' }}>
                        <p style={{ color: '#718096', margin: '0.25rem 0' }}>Date: {event.date}</p>
                        <p style={{ color: '#718096', margin: '0.25rem 0' }}>Venue: {event.venue}</p>
                        <p style={{ color: '#718096', margin: '0.25rem 0' }}>Expected Guests: {event.expectedGuests}</p>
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
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* My Properties Tab */}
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
                      <p style={{ color: '#718096', margin: '0.25rem 0' }}>Agent: <span style={{ fontWeight: 'bold' }}>{property.agent}</span></p>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Aadhaar Verification */}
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
              }}>Aadhaar Authentication</h3>
              
              <div style={{
                background: '#fed7aa',
                border: '1px solid #f6ad55',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>⚠️</span>
                  <p style={{
                    color: '#c05621',
                    fontWeight: '600',
                    margin: '0'
                  }}>Aadhaar verification is required for property owners</p>
                </div>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>
                    Aadhaar Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter 12-digit Aadhaar number"
                    maxLength="12"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>
                    Verification Status
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                      background: '#fed7aa',
                      color: '#c05621',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}>
                      Pending Verification
                    </span>
                    <button style={{
                      background: '#38a169',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#2f855a'}
                    onMouseOut={(e) => e.target.style.background = '#38a169'}
                    >
                      Verify Now
                    </button>
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: '1rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Upload Aadhaar Document
                </label>
                <div style={{
                  border: '2px dashed #e2e8f0',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📄</div>
                  <div>
                    <label htmlFor="aadhaar-upload" style={{ cursor: 'pointer' }}>
                      <span style={{
                        color: '#2d3748',
                        fontWeight: '600'
                      }}>
                        Click to upload Aadhaar copy
                      </span>
                      <input id="aadhaar-upload" name="aadhaar-upload" type="file" style={{ display: 'none' }} accept="image/*,application/pdf"/>
                    </label>
                    <p style={{
                      fontSize: '0.8rem',
                      color: '#a0aec0',
                      margin: '0.25rem 0 0 0'
                    }}>PNG, JPG, PDF up to 10MB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Information */}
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
              }}>Profile Information</h3>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Email</label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Business Name</label>
                  <input
                    type="text"
                    placeholder="Enter business name"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
              </div>
              
              <div style={{ marginTop: '1.5rem' }}>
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
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Agent Modal */}
      {showCreateAgentModal && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '2rem',
            width: '90%',
            maxWidth: '400px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              color: '#2d3748'
            }}>Create New Agent</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>
                  Agent Name
                </label>
                <input
                  type="text"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  placeholder="Enter agent name"
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  placeholder="Enter phone number"
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>
                  Agent ID (Auto-generated)
                </label>
                <input
                  type="text"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    background: '#f7fafc',
                    fontSize: '1rem'
                  }}
                  value="AGT004"
                  readOnly
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>
                  Password
                </label>
                <input
                  type="password"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  placeholder="Create password"
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>
                  Assign Properties
                </label>
                <select
                  multiple
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    height: '6rem',
                    fontSize: '1rem'
                  }}
                >
                  <option>Grand Palace Hall</option>
                  <option>Royal Gardens</option>
                  <option>City Convention Center</option>
                  <option>Sunset Resort</option>
                </select>
                <p style={{
                  fontSize: '0.8rem',
                  color: '#a0aec0',
                  margin: '0.25rem 0 0 0'
                }}>Hold Ctrl/Cmd to select multiple properties</p>
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '0.75rem',
              marginTop: '1.5rem'
            }}>
              <button
                onClick={() => setShowCreateAgentModal(false)}
                style={{
                  padding: '0.5rem 1rem',
                  color: '#718096',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#f7fafc'}
                onMouseOut={(e) => e.target.style.background = 'white'}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCreateAgentModal(false);
                  alert('Agent created successfully!');
                }}
                style={{
                  padding: '0.5rem 1rem',
                  background: '#38a169',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#2f855a'}
                onMouseOut={(e) => e.target.style.background = '#38a169'}
              >
                Create Agent
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && selectedAgent && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '2rem',
            width: '90%',
            maxWidth: '400px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              color: '#2d3748'
            }}>Pay Agent Commission</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ color: '#718096', margin: '0.25rem 0' }}>Agent: <span style={{ fontWeight: '600' }}>{selectedAgent.agentName}</span></p>
              <p style={{ color: '#718096', margin: '0.25rem 0' }}>Agent ID: <span style={{ fontWeight: '600' }}>{selectedAgent.agentId}</span></p>
              <p style={{ color: '#718096', margin: '0.25rem 0' }}>Commission Amount: <span style={{ fontWeight: 'bold', color: '#38a169' }}>{selectedAgent.commission}</span></p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>
                  Payment Method
                </label>
                <select style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}>
                  <option>Bank Transfer</option>
                  <option>UPI</option>
                  <option>Digital Wallet</option>
                  <option>Cash</option>
                </select>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>
                  Transaction Note
                </label>
                <textarea
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  rows="3"
                  placeholder="Add a note for this payment..."
                ></textarea>
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '0.75rem',
              marginTop: '1.5rem'
            }}>
              <button
                onClick={() => {
                  setShowPaymentModal(false);
                  setSelectedAgent(null);
                }}
                style={{
                  padding: '0.5rem 1rem',
                  color: '#718096',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#f7fafc'}
                onMouseOut={(e) => e.target.style.background = 'white'}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowPaymentModal(false);
                  setSelectedAgent(null);
                  alert('Payment processed successfully!');
                }}
                style={{
                  padding: '0.5rem 1rem',
                  background: '#38a169',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#2f855a'}
                onMouseOut={(e) => e.target.style.background = '#38a169'}
              >
                Process Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
