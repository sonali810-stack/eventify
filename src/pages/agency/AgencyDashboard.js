// src/pages/agency/AgencyDashboard.js (COMPLETE WITH DUMMY DATA)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AgencyDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('browse-properties');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [agencyData, setAgencyData] = useState(null);
  const [showPropertyDetailsModal, setShowPropertyDetailsModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showMyPropertyDetailsModal, setShowMyPropertyDetailsModal] = useState(false);

  // DUMMY DATA - Properties available for agencies
  const dummyProperties = [
    {
      id: 1,
      name: 'Grand Palace Banquet Hall',
      location: 'Connaught Place, New Delhi',
      capacity: 500,
      commission: '15%',
      rating: 4.8,
      image: '🏰',
      pricePerDay: '₹50,000',
      amenities: ['AC', 'Parking', 'Catering', 'DJ Setup']
    },
    {
      id: 2,
      name: 'Royal Garden Resort',
      location: 'MG Road, Bangalore',
      capacity: 300,
      commission: '12%',
      rating: 4.6,
      image: '🌳',
      pricePerDay: '₹35,000',
      amenities: ['Garden', 'Pool', 'AC', 'Parking']
    },
    {
      id: 3,
      name: 'Skyline Convention Center',
      location: 'Bandra West, Mumbai',
      capacity: 800,
      commission: '18%',
      rating: 4.9,
      image: '🏢',
      pricePerDay: '₹80,000',
      amenities: ['AC', 'Projector', 'WiFi', 'Valet']
    },
    {
      id: 4,
      name: 'Lakeside Villa',
      location: 'Koramangala, Bangalore',
      capacity: 200,
      commission: '10%',
      rating: 4.5,
      image: '🏡',
      pricePerDay: '₹25,000',
      amenities: ['Lake View', 'Parking', 'Catering']
    }
  ];

  // DUMMY DATA - Event requests (converted to state)
  const [eventRequests, setEventRequests] = useState([
    {
      id: 1,
      clientName: 'Rajesh Kumar',
      eventType: 'Wedding',
      date: '2025-11-15',
      venue: 'Grand Palace Banquet Hall',
      guests: 450,
      status: 'Pending',
      amount: '₹50,000'
    },
    {
      id: 2,
      clientName: 'Priya Sharma',
      eventType: 'Corporate Event',
      date: '2025-10-25',
      venue: 'Skyline Convention Center',
      guests: 600,
      status: 'Approved',
      amount: '₹80,000'
    },
    {
      id: 3,
      clientName: 'Amit Patel',
      eventType: 'Birthday Party',
      date: '2025-10-30',
      venue: 'Lakeside Villa',
      guests: 150,
      status: 'Pending',
      amount: '₹25,000'
    }
  ]);

  // Check authentication
  useEffect(() => {
    const checkAuth = () => {
      const agencyAuth = localStorage.getItem('agencyAuthenticated');
      const storedAgencyData = localStorage.getItem('agencyData');
      const loginTime = localStorage.getItem('agencyLoginTime');

      if (agencyAuth === 'true' && storedAgencyData && loginTime) {
        const loginDate = new Date(loginTime);
        const now = new Date();
        const hoursDiff = (now - loginDate) / (1000 * 60 * 60);

        if (hoursDiff < 24) {
          setIsAuthenticated(true);
          setAgencyData(JSON.parse(storedAgencyData));
        } else {
          localStorage.removeItem('agencyAuthenticated');
          localStorage.removeItem('agencyData');
          localStorage.removeItem('agencyLoginTime');
          navigate('/auth');
        }
      } else {
        navigate('/auth');
      }
      setIsLoading(false);
    };

    checkAuth();

    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('agencyAuthenticated');
    localStorage.removeItem('agencyData');
    localStorage.removeItem('agencyLoginTime');
    navigate('/');
  };

  // Property handlers
  const handleBrowseProperty = (property) => {
    setSelectedProperty(property);
    setShowPropertyDetailsModal(true);
  };

  const handleViewMyPropertyDetails = (property) => {
    setSelectedProperty(property);
    setShowMyPropertyDetailsModal(true);
  };

  // Event request handlers
  const handleApproveRequest = (requestId) => {
    setEventRequests(prevRequests =>
      prevRequests.map(request =>
        request.id === requestId
          ? { ...request, status: 'Approved' }
          : request
      )
    );
    alert('Event request approved successfully!');
  };

  const handleRejectRequest = (requestId) => {
    if (window.confirm('Are you sure you want to reject this event request?')) {
      setEventRequests(prevRequests =>
        prevRequests.map(request =>
          request.id === requestId
            ? { ...request, status: 'Rejected' }
            : request
        )
      );
      alert('Event request rejected!');
    }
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
          gap: '2rem'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid rgba(255, 255, 255, 0.3)',
            borderTop: '4px solid #ffffff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0' }}>
            Loading Agency Dashboard...
          </h2>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      color: '#1f2937',
      display: 'flex'
    }}>
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes slideInRight { 0% { transform: translateX(100px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
        @keyframes slideInLeft { 0% { transform: translateX(-100px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
        @keyframes fadeInUp { 0% { transform: translateY(30px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        
        .hover-lift:hover { transform: translateY(-5px) !important; box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15) !important; }
        .hover-glow:hover { box-shadow: 0 0 20px rgba(102, 126, 234, 0.5) !important; }
        .fade-in-up { animation: fadeInUp 0.6s ease forwards; }
        .slide-in-right { animation: slideInRight 0.8s ease forwards; }
        .slide-in-left { animation: slideInLeft 0.8s ease forwards; }
        .float { animation: float 3s ease-in-out infinite; }
        .menu-item { transition: all 0.3s ease; }
        .card-gradient { background: linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.03)); }
        .card-gradient:hover { background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.05)); }
      `}</style>

      {/* Sidebar */}
      <div className="slide-in-left" style={{
        width: '280px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.1)'
      }}>
        {/* Logo */}
        <div style={{ padding: '2rem', borderBottom: '1px solid rgba(0, 0, 0, 0.1)' }}>
          <div className="hover-glow" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
            }}>
              <span style={{ fontSize: '1.8rem' }}>🏢</span>
            </div>
            <div>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                margin: '0',
                color: '#1f2937'
              }}>Eventify</h2>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                margin: '0',
                fontWeight: '500'
              }}>Agency Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <div style={{ flex: 1, padding: '1rem 0', overflow: 'auto' }}>
          {[
            { id: 'browse-properties', icon: '🏢', name: 'Browse Properties', badge: dummyProperties.length, desc: 'Available venues' },
            { id: 'my-properties', icon: '📋', name: 'My Properties', badge: 2, desc: 'Selected venues' },
            { id: 'event-requests', icon: '📅', name: 'Event Requests', badge: eventRequests.length, desc: 'Manage bookings' },
            { id: 'earnings', icon: '💰', name: 'Earnings', badge: null, desc: 'Commission tracking' },
            { id: 'profile', icon: '👤', name: 'Profile', badge: null, desc: 'Agency details' }
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="menu-item"
              style={{
                margin: '0.25rem 1rem',
                padding: '0.875rem 1rem',
                cursor: 'pointer',
                background: activeTab === item.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                color: activeTab === item.id ? 'white' : '#4b5563',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontWeight: activeTab === item.id ? '600' : '500',
                fontSize: '0.925rem',
                transform: activeTab === item.id ? 'translateX(4px)' : 'translateX(0)',
                boxShadow: activeTab === item.id ? '0 8px 25px rgba(102, 126, 234, 0.3)' : 'none'
              }}
            >
              <span style={{ fontSize: '1.25rem', opacity: activeTab === item.id ? 1 : 0.7 }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div>{item.name}</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '0.125rem' }}>{item.desc}</div>
              </div>
              {item.badge !== null && (
                <span style={{
                  background: activeTab === item.id ? 'rgba(255, 255, 255, 0.2)' : 'rgba(102, 126, 234, 0.1)',
                  color: activeTab === item.id ? 'white' : '#667eea',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: '600'
                }}>{item.badge}</span>
              )}
            </div>
          ))}
        </div>

        {/* User Profile & Logout */}
        <div style={{ padding: '1rem', borderTop: '1px solid rgba(0, 0, 0, 0.1)' }}>
          <div className="card-gradient hover-lift" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1rem',
            padding: '0.75rem',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem'
            }}>🏢</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.925rem' }}>
                {agencyData?.organizationName || 'Event Pro Agency'}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                {agencyData?.email || 'agency@eventify.com'}
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="hover-lift"
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              border: 'none',
              color: 'white',
              padding: '0.875rem 1rem',
              borderRadius: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              justifyContent: 'center',
              fontSize: '0.925rem',
              fontFamily: 'inherit'
            }}
          >
            <span>🚪</span>
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <header className="slide-in-right" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
        }}>
          <div>
            <h1 style={{
              fontSize: '2rem',
              fontWeight: '700',
              margin: '0',
              color: '#1f2937'
            }}>
              Welcome, {agencyData?.fullName || 'Agency User'}! 👋
            </h1>
            <p style={{
              fontSize: '1rem',
              color: '#6b7280',
              margin: '0.25rem 0 0 0',
              fontWeight: '500'
            }}>
              {currentDate.toLocaleDateString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })} • {currentDate.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: '#f9fafb',
              borderRadius: '12px',
              padding: '0.75rem 1rem',
              border: '2px solid #e5e7eb',
              minWidth: '280px'
            }}>
              <span style={{ color: '#9ca3af', marginRight: '0.75rem' }}>🔍</span>
              <input
                type="text"
                placeholder="Search properties, events..."
                style={{
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  color: '#1f2937',
                  fontSize: '0.925rem',
                  width: '100%',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div className="hover-lift" style={{
              position: 'relative',
              background: '#f9fafb',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              border: '2px solid #e5e7eb',
              transition: 'all 0.3s ease'
            }}>
              <span>🔔</span>
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                width: '12px',
                height: '12px',
                background: '#ef4444',
                borderRadius: '50%',
                fontSize: '0.625rem',
                color: 'white',
                fontWeight: '700'
              }}>{eventRequests.filter(r => r.status === 'Pending').length}</div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div style={{
          flex: 1,
          padding: '2rem',
          background: '#f8fafc',
          overflow: 'auto'
        }}>
          {/* BROWSE PROPERTIES TAB - WITH DUMMY DATA */}
          {activeTab === 'browse-properties' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                🏢 Browse Properties
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem'
              }}>
                {dummyProperties.map((property) => (
                  <div key={property.id} className="hover-lift" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f1f5f9',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }}>
                      {property.image}
                    </div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                      {property.name}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>
                      📍 {property.location}
                    </p>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '0.75rem',
                      marginBottom: '1rem'
                    }}>
                      <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Capacity</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937' }}>
                          {property.capacity} guests
                        </div>
                      </div>
                      <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Commission</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#10b981' }}>
                          {property.commission}
                        </div>
                      </div>
                    </div>

                    <div style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>
                      <strong>Price:</strong> {property.pricePerDay}/day
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                      {property.amenities.map((amenity, idx) => (
                        <span key={idx} style={{
                          background: '#e0e7ff',
                          color: '#667eea',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '6px',
                          fontSize: '0.75rem',
                          fontWeight: '500'
                        }}>{amenity}</span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#f59e0b' }}>⭐</span>
                        <span style={{ fontWeight: '600', color: '#1f2937' }}>{property.rating}</span>
                      </div>
                      <button
                        onClick={() => handleBrowseProperty(property)}
                        style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          border: 'none',
                          padding: '0.75rem 1.5rem',
                          borderRadius: '8px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontFamily: 'inherit'
                        }}
                      >
                        Select Property
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EVENT REQUESTS TAB - WITH DUMMY DATA */}
          {activeTab === 'event-requests' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                📅 Event Requests
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {eventRequests.map((request) => (
                  <div key={request.id} className="hover-lift" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f1f5f9',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                          {request.eventType} - {request.clientName}
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>
                          📍 {request.venue}
                        </p>

                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                          gap: '1rem'
                        }}>
                          <div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Date</div>
                            <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>
                              {new Date(request.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Guests</div>
                            <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>
                              {request.guests} people
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Amount</div>
                            <div style={{ fontSize: '1rem', fontWeight: '600', color: '#10b981' }}>
                              {request.amount}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-end' }}>
                        <span style={{
                          background: request.status === 'Approved' ? '#dcfce7' : '#fef3c7',
                          color: request.status === 'Approved' ? '#15803d' : '#92400e',
                          padding: '0.5rem 1rem',
                          borderRadius: '8px',
                          fontSize: '0.85rem',
                          fontWeight: '600'
                        }}>
                          {request.status}
                        </span>

                        {request.status === 'Pending' && (
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                              onClick={() => handleApproveRequest(request.id)}
                              style={{
                                background: '#10b981',
                                color: 'white',
                                border: 'none',
                                padding: '0.5rem 1rem',
                                borderRadius: '6px',
                                fontSize: '0.85rem',
                                fontWeight: '600',
                                cursor: 'pointer',
                                fontFamily: 'inherit'
                              }}
                            >Approve</button>
                            <button
                              onClick={() => handleRejectRequest(request.id)}
                              style={{
                                background: '#ef4444',
                                color: 'white',
                                border: 'none',
                                padding: '0.5rem 1rem',
                                borderRadius: '6px',
                                fontSize: '0.85rem',
                                fontWeight: '600',
                                cursor: 'pointer',
                                fontFamily: 'inherit'
                              }}
                            >Reject</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MY PROPERTIES TAB */}
          {activeTab === 'my-properties' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                📋 My Selected Properties
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem'
              }}>
                {dummyProperties.slice(0, 2).map((property) => (
                  <div key={property.id} className="hover-lift" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: '2px solid #10b981'
                  }}>
                    <div style={{
                      background: '#10b981',
                      color: 'white',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      display: 'inline-block',
                      marginBottom: '1rem'
                    }}>Active Property</div>

                    <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }}>
                      {property.image}
                    </div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                      {property.name}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>
                      📍 {property.location}
                    </p>

                    <div style={{
                      background: '#f9fafb',
                      padding: '1rem',
                      borderRadius: '8px',
                      marginBottom: '1rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>Total Bookings:</span>
                        <span style={{ fontWeight: '600', color: '#1f2937' }}>5</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#6b7280' }}>Commission Earned:</span>
                        <span style={{ fontWeight: '600', color: '#10b981' }}>₹15,000</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleViewMyPropertyDetails(property)}
                      style={{
                        width: '100%',
                        background: '#667eea',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontFamily: 'inherit'
                      }}
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EARNINGS TAB */}
          {activeTab === 'earnings' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                💰 Earnings Overview
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  { title: 'Total Earnings', value: '₹45,000', color: '#10b981', icon: '💰' },
                  { title: 'This Month', value: '₹15,000', color: '#667eea', icon: '📅' },
                  { title: 'Completed Events', value: '8', color: '#f59e0b', icon: '✅' },
                  { title: 'Avg Commission', value: '13.5%', color: '#8b5cf6', icon: '📊' }
                ].map((stat, index) => (
                  <div key={index} className="hover-lift" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    textAlign: 'center',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{stat.icon}</div>
                    <div style={{ fontSize: '2rem', fontWeight: '800', color: stat.color, marginBottom: '0.5rem' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '0.925rem', color: '#6b7280', fontWeight: '500' }}>{stat.title}</div>
                  </div>
                ))}
              </div>

              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937', marginBottom: '1.5rem' }}>
                  Recent Transactions
                </h3>

                {[
                  { event: 'Wedding - Grand Palace', date: '2025-10-15', amount: '₹7,500', status: 'Received' },
                  { event: 'Corporate Event - Skyline', date: '2025-10-10', amount: '₹14,400', status: 'Received' },
                  { event: 'Birthday - Lakeside Villa', date: '2025-10-05', amount: '₹2,500', status: 'Pending' }
                ].map((transaction, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    background: '#f9fafb',
                    borderRadius: '8px',
                    marginBottom: '0.75rem'
                  }}>
                    <div>
                      <div style={{ fontWeight: '600', color: '#1f2937', marginBottom: '0.25rem' }}>
                        {transaction.event}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#6b7280' }}>{transaction.date}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: '700', color: '#10b981', marginBottom: '0.25rem' }}>
                        {transaction.amount}
                      </div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: transaction.status === 'Received' ? '#10b981' : '#f59e0b',
                        fontWeight: '600'
                      }}>{transaction.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                👤 Agency Profile
              </h2>

              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s ease'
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
                    justifyContent: 'center',
                    fontSize: '2rem'
                  }}>🏢</div>
                  <div>
                    <h3 style={{
                      fontSize: '1.4rem',
                      fontWeight: '600',
                      color: '#1f2937',
                      margin: '0 0 0.5rem 0'
                    }}>{agencyData?.organizationName || 'Event Pro Agency'}</h3>
                    <p style={{
                      fontSize: '1rem',
                      color: '#6b7280',
                      margin: '0 0 0.25rem 0'
                    }}>{agencyData?.email || 'agency@eventify.com'}</p>
                    <p style={{
                      fontSize: '0.9rem',
                      color: '#9ca3af',
                      margin: '0'
                    }}>@{agencyData?.username || 'agency_user'} • +91 {agencyData?.phone || 'XXXXXXXXXX'}</p>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1.5rem'
                }}>
                  {[
                    { label: 'Total Events', value: '8', icon: '🎉' },
                    { label: 'Active Properties', value: '2', icon: '🏢' },
                    { label: 'Total Earnings', value: '₹45,000', icon: '💰' },
                    { label: 'Rating', value: '4.8', icon: '⭐' }
                  ].map((stat) => (
                    <div key={stat.label} className="card-gradient hover-lift" style={{
                      padding: '1.5rem',
                      borderRadius: '12px',
                      textAlign: 'center',
                      transition: 'all 0.3s ease'
                    }}>
                      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                      <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#1f2937',
                        marginBottom: '0.25rem'
                      }}>{stat.value}</div>
                      <div style={{
                        fontSize: '0.9rem',
                        color: '#6b7280',
                        fontWeight: '500'
                      }}>{stat.label}</div>
                    </div>
                  ))}
                </div>

                {agencyData?.registrationDate && (
                  <div style={{
                    marginTop: '2rem',
                    padding: '1rem',
                    background: '#f9fafb',
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <p style={{
                      fontSize: '0.9rem',
                      color: '#6b7280',
                      margin: '0'
                    }}>
                      Member since {new Date(agencyData.registrationDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Property Details Modal (for Browse Properties) */}
        {showPropertyDetailsModal && selectedProperty && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }} onClick={() => setShowPropertyDetailsModal(false)}>
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2rem',
              maxWidth: '600px',
              width: '90%',
              maxHeight: '80vh',
              overflow: 'auto'
            }} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: 0 }}>
                  Property Details
                </h2>
                <button
                  onClick={() => setShowPropertyDetailsModal(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    color: '#6b7280'
                  }}
                >×</button>
              </div>

              <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }}>
                {selectedProperty.image}
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                  {selectedProperty.name}
                </h3>
                <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>📍 {selectedProperty.location}</p>
                <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>👥 Capacity: {selectedProperty.capacity}</p>
                <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#10b981' }}>₹{selectedProperty.price}/day</p>
              </div>

              <div style={{
                background: '#f9fafb',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                  Amenities
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedProperty.amenities?.map((amenity, index) => (
                    <span key={index} style={{
                      background: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      color: '#6b7280'
                    }}>
                      {amenity}
                    </span>
                  )) || <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>No amenities listed</span>}
                </div>
              </div>

              <button
                onClick={() => setShowPropertyDetailsModal(false)}
                style={{
                  width: '100%',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit'
                }}
              >Close</button>
            </div>
          </div>
        )}

        {/* My Property Details Modal */}
        {showMyPropertyDetailsModal && selectedProperty && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }} onClick={() => setShowMyPropertyDetailsModal(false)}>
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2rem',
              maxWidth: '600px',
              width: '90%',
              maxHeight: '80vh',
              overflow: 'auto'
            }} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: 0 }}>
                  My Property Details
                </h2>
                <button
                  onClick={() => setShowMyPropertyDetailsModal(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    color: '#6b7280'
                  }}
                >×</button>
              </div>

              <div style={{
                background: '#10b981',
                color: 'white',
                padding: '0.35rem 0.75rem',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: '600',
                display: 'inline-block',
                marginBottom: '1rem'
              }}>Active Property</div>

              <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }}>
                {selectedProperty.image}
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                  {selectedProperty.name}
                </h3>
                <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>📍 {selectedProperty.location}</p>
                <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>👥 Capacity: {selectedProperty.capacity}</p>
                <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#10b981' }}>₹{selectedProperty.price}/day</p>
              </div>

              <div style={{
                background: '#f9fafb',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                  Performance Stats
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#6b7280' }}>Total Bookings:</span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>5</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6b7280' }}>Commission Earned:</span>
                  <span style={{ fontWeight: '600', color: '#10b981' }}>₹15,000</span>
                </div>
              </div>

              <div style={{
                background: '#f9fafb',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                  Amenities
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedProperty.amenities?.map((amenity, index) => (
                    <span key={index} style={{
                      background: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      color: '#6b7280'
                    }}>
                      {amenity}
                    </span>
                  )) || <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>No amenities listed</span>}
                </div>
              </div>

              <button
                onClick={() => setShowMyPropertyDetailsModal(false)}
                style={{
                  width: '100%',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit'
                }}
              >Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgencyDashboard;
