// src/pages/agency/AgencyDashboard.js (Updated with Admin Dashboard UI Style)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AgencyDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('browse-properties');
  const [currentDate, setCurrentDate] = useState(new Date());
  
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
    
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(timer);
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
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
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
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ 
              fontSize: '1.5rem', 
              fontWeight: '600', 
              margin: '0 0 0.5rem 0',
              letterSpacing: '0.025em'
            }}>Loading Agency Dashboard</h2>
            <p style={{ 
              fontSize: '1rem', 
              opacity: '0.8',
              margin: '0',
              fontWeight: '400'
            }}>Please wait while we prepare your data...</p>
          </div>
        </div>
        <style>{`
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

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      color: '#1f2937',
      display: 'flex'
    }}>
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes slideInRight { 0% { transform: translateX(100px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
        @keyframes slideInLeft { 0% { transform: translateX(-100px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
        @keyframes fadeInUp { 0% { transform: translateY(30px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 5px rgba(102, 126, 234, 0.5); } 50% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.8), 0 0 30px rgba(102, 126, 234, 0.6); } }
        @keyframes borderAnimation { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        
        .hover-lift:hover { transform: translateY(-8px) !important; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important; }
        .hover-glow:hover { animation: glow 2s infinite !important; transition: all 0.3s ease !important; }
        .border-animation { position: relative; background: linear-gradient(-45deg, #667eea, #764ba2, #667eea, #764ba2); background-size: 400% 400%; animation: borderAnimation 3s ease infinite; padding: 2px; border-radius: 16px; }
        .border-animation > div { background: white; border-radius: 14px; }
        .shimmer-effect { position: relative; overflow: hidden; }
        .shimmer-effect::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent); transform: translateX(-100%); animation: shimmer 2s infinite; }
        .menu-item { position: relative; overflow: hidden; }
        .menu-item::before { content: ''; position: absolute; left: 0; top: 0; width: 0; height: 100%; background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1)); transition: width 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); z-index: -1; }
        .menu-item:hover::before { width: 100%; }
        .pulse-animation { animation: pulse 2s infinite; }
        .fade-in-up { animation: fadeInUp 0.6s ease forwards; }
        .slide-in-right { animation: slideInRight 0.8s ease forwards; }
        .slide-in-left { animation: slideInLeft 0.8s ease forwards; }
        .card-gradient { background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.05)); transition: all 0.3s ease; }
        .card-gradient:hover { background: linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.1)); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(102, 126, 234, 0.2); }
        .notification-badge { animation: pulse 2s infinite; }
        .loading-bar { position: relative; overflow: hidden; background: #f1f5f9; }
        .loading-bar::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.6), transparent); animation: shimmer 2s infinite; }
      `}</style>
      
      {/* Enhanced Sidebar */}
      <div className="slide-in-left" style={{
        width: '280px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.1)'
      }}>
        {/* Logo Section */}
        <div style={{
          padding: '2rem',
          borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
        }}>
          <div className="hover-glow" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            cursor: 'pointer'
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
              <span style={{ fontSize: '1.8rem', filter: 'brightness(0) invert(1)' }}>🏢</span>
            </div>
            <div>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                margin: '0',
                color: '#1f2937',
                letterSpacing: '0.025em'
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
            { id: 'browse-properties', icon: '🏢', name: 'Browse Properties', badge: null, desc: 'Available venues' },
            { id: 'my-properties', icon: '📋', name: 'My Properties', badge: 0, desc: 'Selected venues' },
            { id: 'event-requests', icon: '📅', name: 'Event Requests', badge: 0, desc: 'Manage bookings' },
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
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontWeight: activeTab === item.id ? '600' : '500',
                fontSize: '0.925rem',
                transform: activeTab === item.id ? 'translateX(4px)' : 'translateX(0)',
                boxShadow: activeTab === item.id ? '0 8px 25px rgba(102, 126, 234, 0.3)' : 'none'
              }}
            >
              <span style={{ 
                fontSize: '1.25rem', 
                opacity: activeTab === item.id ? 1 : 0.7,
                transition: 'all 0.3s ease'
              }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div>{item.name}</div>
                <div style={{
                  fontSize: '0.75rem',
                  opacity: 0.8,
                  marginTop: '0.125rem'
                }}>{item.desc}</div>
              </div>
              {item.badge !== null && (
                <span style={{
                  background: activeTab === item.id ? 'rgba(255, 255, 255, 0.2)' : 'rgba(102, 126, 234, 0.1)',
                  color: activeTab === item.id ? 'white' : '#667eea',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  minWidth: '20px',
                  textAlign: 'center'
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
            cursor: 'pointer'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600',
              fontSize: '1rem'
            }}>
              🏢
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.925rem' }}>
                Event Pro Agency
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                {localStorage.getItem('agencyEmail') || 'agency@eventify.com'}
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
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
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

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Header */}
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
              color: '#1f2937',
              letterSpacing: '0.025em'
            }}>
              Welcome, Event Pro Agency! 👋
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

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            {/* Search Bar */}
            <div className="shimmer-effect hover-glow" style={{
              display: 'flex',
              alignItems: 'center',
              background: '#f9fafb',
              borderRadius: '12px',
              padding: '0.75rem 1rem',
              border: '2px solid #e5e7eb',
              transition: 'all 0.3s ease',
              minWidth: '280px'
            }}>
              <span style={{ color: '#9ca3af', marginRight: '0.75rem', fontSize: '1.125rem' }}>🔍</span>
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
                  fontWeight: '500',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            {/* Notifications */}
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
              <span style={{ fontSize: '1.25rem' }}>🔔</span>
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                width: '12px',
                height: '12px',
                background: '#ef4444',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.625rem',
                color: 'white',
                fontWeight: '700'
              }}>0</div>
            </div>

            {/* Quick Actions */}
            <button className="hover-lift" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.925rem',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              fontFamily: 'inherit',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
            }}>
              + Quick Action
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div style={{
          flex: 1,
          padding: '2rem',
          background: '#f8fafc',
          overflow: 'auto'
        }}>
          {/* BROWSE PROPERTIES TAB */}
          {activeTab === 'browse-properties' && (
            <div className="fade-in-up">
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
              }}>
                <h2 style={{
                  fontSize: '2rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  margin: '0'
                }}>🏢 Browse Properties</h2>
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

              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '4rem 2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '4rem',
                  marginBottom: '1rem',
                  opacity: '0.5'
                }}>🏢</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '1rem'
                }}>No Properties Available</h3>
                <p style={{
                  fontSize: '1rem',
                  color: '#6b7280',
                  marginBottom: '2rem',
                  maxWidth: '400px',
                  margin: '0 auto 2rem auto'
                }}>Property owners haven't listed any properties yet. Check back later for available properties to manage.</p>
                <button
                  onClick={() => setActiveTab('my-properties')}
                  className="hover-lift"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    color: 'white',
                    padding: '0.875rem 2rem',
                    borderRadius: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontFamily: 'inherit'
                  }}
                >
                  Check My Properties
                </button>
              </div>
            </div>
          )}

          {/* MY PROPERTIES TAB */}
          {activeTab === 'my-properties' && (
            <div className="fade-in-up">
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '2rem'
              }}>📋 My Properties</h2>

              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '4rem 2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '4rem',
                  marginBottom: '1rem',
                  opacity: '0.5'
                }}>📋</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '1rem'
                }}>No Properties Selected</h3>
                <p style={{
                  fontSize: '1rem',
                  color: '#6b7280',
                  marginBottom: '2rem',
                  maxWidth: '400px',
                  margin: '0 auto 2rem auto'
                }}>You haven't selected any properties to manage yet. Browse available properties and start managing events.</p>
                <button
                  onClick={() => setActiveTab('browse-properties')}
                  className="hover-lift"
                  style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    border: 'none',
                    color: 'white',
                    padding: '0.875rem 2rem',
                    borderRadius: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontFamily: 'inherit'
                  }}
                >
                  Browse Properties
                </button>
              </div>
            </div>
          )}

          {/* EVENT REQUESTS TAB */}
          {activeTab === 'event-requests' && (
            <div className="fade-in-up">
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
              }}>
                <div>
                  <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0 0 0.5rem 0'
                  }}>📅 Event Requests</h2>
                  <p style={{
                    fontSize: '1rem',
                    color: '#6b7280',
                    margin: '0'
                  }}>Manage incoming event requests and bookings</p>
                </div>
              </div>

              {/* Request Status Tabs */}
              <div style={{
                display: 'flex',
                background: 'white',
                borderRadius: '12px',
                padding: '0.5rem',
                marginBottom: '2rem',
                border: '1px solid #f1f5f9',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
              }}>
                {['All Requests', 'Pending', 'Approved', 'Rejected'].map((status, index) => (
                  <button
                    key={status}
                    className="hover-lift"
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
                      transition: 'all 0.3s ease',
                      fontFamily: 'inherit'
                    }}
                  >
                    {status} (0)
                  </button>
                ))}
              </div>

              {/* Empty State */}
              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '4rem 2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '4rem',
                  marginBottom: '1rem',
                  opacity: '0.5'
                }}>📅</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '1rem'
                }}>No Event Requests</h3>
                <p style={{
                  fontSize: '1rem',
                  color: '#6b7280',
                  marginBottom: '2rem',
                  maxWidth: '400px',
                  margin: '0 auto 2rem auto'
                }}>No event requests have been received yet. Once clients start requesting your services, they will appear here.</p>
                <button
                  onClick={() => setActiveTab('browse-properties')}
                  className="hover-lift"
                  style={{
                    background: 'linear-gradient(135deg, #4299E1 0%, #3182CE 100%)',
                    border: 'none',
                    color: 'white',
                    padding: '0.875rem 2rem',
                    borderRadius: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontFamily: 'inherit'
                  }}
                >
                  Browse Properties
                </button>
              </div>
            </div>
          )}

          {/* EARNINGS TAB */}
          {activeTab === 'earnings' && (
            <div className="fade-in-up">
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '2rem'
              }}>💰 Earnings Overview</h2>

              {/* Earnings Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  { title: 'Total Earnings', value: '₹0', color: '#10b981', icon: '💰' },
                  { title: 'This Month', value: '₹0', color: '#667eea', icon: '📅' },
                  { title: 'Completed Events', value: '0', color: '#f59e0b', icon: '✅' },
                  { title: 'Commission Rate', value: '10%', color: '#8b5cf6', icon: '📊' }
                ].map((stat, index) => (
                  <div key={index} className="border-animation">
                    <div className="hover-lift" style={{ padding: '2rem', textAlign: 'center' }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{stat.icon}</div>
                      <div style={{ fontSize: '2rem', fontWeight: '800', color: stat.color, marginBottom: '0.5rem' }}>{stat.value}</div>
                      <div style={{ fontSize: '0.925rem', color: '#6b7280', fontWeight: '500' }}>{stat.title}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '4rem 2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '4rem',
                  marginBottom: '1rem',
                  opacity: '0.5'
                }}>💰</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '1rem'
                }}>No Earnings Yet</h3>
                <p style={{
                  fontSize: '1rem',
                  color: '#6b7280',
                  marginBottom: '2rem',
                  maxWidth: '400px',
                  margin: '0 auto 2rem auto'
                }}>Start managing events to earn commissions. Your earnings will be displayed here once you complete your first booking.</p>
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="fade-in-up">
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '2rem'
              }}>👤 Agency Profile</h2>

              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9'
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
                      color: '#1f2937',
                      margin: '0 0 0.5rem 0'
                    }}>Event Pro Agency</h3>
                    <p style={{
                      fontSize: '1rem',
                      color: '#6b7280',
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
                  ].map((stat, index) => (
                    <div key={stat.label} className="card-gradient hover-lift" style={{
                      padding: '1.5rem',
                      borderRadius: '12px',
                      textAlign: 'center',
                      border: '1px solid #f1f5f9'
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
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgencyDashboard;
