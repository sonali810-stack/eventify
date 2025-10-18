// src/pages/admin/AdminDashboard.js (SIMPLIFIED - REMOVED UNWANTED SECTIONS)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentDate, setCurrentDate] = useState(new Date());

  // Settings state
  const [platformName, setPlatformName] = useState('Eventify');
  const [contactEmail, setContactEmail] = useState('admin@eventify.com');

  // Venue details modal state
  const [showVenueDetailsModal, setShowVenueDetailsModal] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(null);

  // Enhanced stats (removed unwanted stats)
  const [stats] = useState({
    totalUsers: 2847,
    totalVenues: 156,
    newJoinedUsers: 234
  });

  // REDUCED user data (only 3 users)
  const userData = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', role: 'Customer', phone: '+91-9876543210', status: 'Active', joined: '2024-01-15', lastActive: '2024-10-16', bookings: 3, totalSpent: 125000 },
    { id: 2, name: 'Priya Patel', email: 'priya.patel@yahoo.com', role: 'Venue Owner', phone: '+91-9876543211', status: 'Active', joined: '2024-02-20', lastActive: '2024-10-15', bookings: 0, totalSpent: 0 },
    { id: 3, name: 'Amit Kumar', email: 'amit.kumar@outlook.com', role: 'Event Manager', phone: '+91-9876543212', status: 'Active', joined: '2024-03-10', lastActive: '2024-10-16', bookings: 8, totalSpent: 340000 }
  ];

  // REDUCED venue data (only 3 venues) - REMOVED revenue and ratings
  const venueData = [
    { id: 1, name: 'Grand Ballroom', owner: 'Rajesh Hotels Pvt Ltd', location: 'Mumbai, Maharashtra', capacity: 500, status: 'Active', type: 'Banquet Hall', amenities: ['AC', 'Parking', 'Catering'], pricePerDay: 50000 },
    { id: 2, name: 'Rooftop Garden', owner: 'Priya Patel', location: 'Delhi, NCR', capacity: 200, status: 'Active', type: 'Outdoor', amenities: ['Garden View', 'Parking'], pricePerDay: 40000 },
    { id: 3, name: 'Conference Hall', owner: 'Business Center Ltd', location: 'Bangalore, Karnataka', capacity: 100, status: 'Active', type: 'Conference', amenities: ['Projector', 'WiFi', 'AC'], pricePerDay: 20000 }
  ];

  // Check authentication
  useEffect(() => {
    const checkAuth = () => {
      const adminAuth = localStorage.getItem('adminAuthenticated');
      const adminUsername = localStorage.getItem('adminUsername');
      const loginTime = localStorage.getItem('adminLoginTime');

      if (adminAuth === 'true' && adminUsername && loginTime) {
        const loginDate = new Date(loginTime);
        const now = new Date();
        const hoursDiff = (now - loginDate) / (1000 * 60 * 60);

        if (hoursDiff < 24) {
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem('adminAuthenticated');
          localStorage.removeItem('adminUsername');
          localStorage.removeItem('adminLoginTime');
          navigate('/admin/login');
        }
      } else {
        navigate('/admin/login');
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
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminUsername');
    localStorage.removeItem('adminLoginTime');
    navigate('/');
  };

  // Handler for viewing venue details
  const handleViewVenueDetails = (venue) => {
    setSelectedVenue(venue);
    setShowVenueDetailsModal(true);
  };

  // Handler for saving settings
  const handleSaveSettings = () => {
    // Save settings to localStorage or backend
    localStorage.setItem('platformName', platformName);
    localStorage.setItem('contactEmail', contactEmail);
    alert('Settings saved successfully!');
  };

  // Handler for resetting settings
  const handleResetSettings = () => {
    setPlatformName('Eventify');
    setContactEmail('admin@eventify.com');
    alert('Settings reset to default values!');
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': case 'confirmed': case 'active': case 'ongoing': case 'paid': return '#10B981';
      case 'pending': case 'under review': case 'upcoming': case 'partial': return '#F59E0B';
      case 'processing': return '#3B82F6';
      case 'rejected': case 'cancelled': case 'failed': case 'inactive': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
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
            }}>Loading Dashboard</h2>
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
              <span style={{ fontSize: '1.8rem', filter: 'brightness(0) invert(1)' }}>🎉</span>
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
              }}>Admin Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu - REMOVED UNWANTED SECTIONS */}
        <div style={{ flex: 1, padding: '1rem 0', overflow: 'auto' }}>
          {[
            { id: 'overview', icon: '📊', name: 'Dashboard', badge: null },
            { id: 'users', icon: '👥', name: 'Users', badge: userData.length },
            { id: 'venues', icon: '🏢', name: 'Venues', badge: venueData.length },
            { id: 'settings', icon: '⚙️', name: 'Settings', badge: null }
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
              <span style={{ flex: 1 }}>{item.name}</span>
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
              {(localStorage.getItem('adminUsername') || 'Admin')[0].toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.925rem' }}>
                {localStorage.getItem('adminUsername') || 'Administrator'}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Super Admin</div>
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
              Welcome back, {localStorage.getItem('adminUsername') || 'Admin'}! 👋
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
                placeholder="Search users, venues..."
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
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="fade-in-up">
              {/* Top Stats Cards - SIMPLIFIED */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  {
                    title: 'Total Users',
                    value: formatNumber(stats.totalUsers),
                    change: '+12.5%',
                    changeType: 'positive',
                    icon: '👥',
                    color: '#667eea',
                    bgColor: 'rgba(102, 126, 234, 0.1)',
                    subtitle: `${formatNumber(1847)} active today`
                  },
                  {
                    title: 'New Registrations',
                    value: formatNumber(stats.newJoinedUsers),
                    change: '+8.2%',
                    changeType: 'positive',
                    icon: '✨',
                    color: '#10b981',
                    bgColor: 'rgba(16, 185, 129, 0.1)',
                    subtitle: 'This month'
                  },
                  {
                    title: 'Total Venues',
                    value: formatNumber(stats.totalVenues),
                    change: '+5.3%',
                    changeType: 'positive',
                    icon: '🏢',
                    color: '#8b5cf6',
                    bgColor: 'rgba(139, 92, 246, 0.1)',
                    subtitle: 'Properties listed'
                  }
                ].map((stat, index) => (
                  <div key={index} className="border-animation">
                    <div className="hover-lift shimmer-effect" style={{
                      padding: '2rem',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '1.5rem'
                      }}>
                        <div className="pulse-animation" style={{
                          width: '60px',
                          height: '60px',
                          background: stat.bgColor,
                          borderRadius: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.75rem'
                        }}>{stat.icon}</div>

                        <div style={{
                          background: stat.changeType === 'positive' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                          color: stat.changeType === 'positive' ? '#10b981' : '#ef4444',
                          padding: '0.5rem 1rem',
                          borderRadius: '20px',
                          fontSize: '0.875rem',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}>
                          <span>{stat.changeType === 'positive' ? '↗' : '↘'}</span>
                          {stat.change}
                        </div>
                      </div>

                      <div style={{
                        fontSize: '2.5rem',
                        fontWeight: '800',
                        color: stat.color,
                        marginBottom: '0.5rem',
                        letterSpacing: '0.025em'
                      }}>{stat.value}</div>

                      <div style={{
                        fontSize: '1.125rem',
                        color: '#1f2937',
                        marginBottom: '0.5rem',
                        fontWeight: '600'
                      }}>{stat.title}</div>

                      <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                      }}>{stat.subtitle}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* System Overview */}
              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9'
              }}>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '2rem'
                }}>System Overview</h3>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1.5rem'
                }}>
                  {[
                    { icon: '👥', title: 'Active Users', value: '1,847', color: '#667eea' },
                    { icon: '🏢', title: 'Listed Venues', value: '156', color: '#8b5cf6' },
                    { icon: '🌐', title: 'System Status', value: 'Online', color: '#10b981' },
                    { icon: '📊', title: 'Performance', value: '98.5%', color: '#f59e0b' }
                  ].map((item, index) => (
                    <div key={index} className="card-gradient hover-lift" style={{
                      padding: '1.5rem',
                      borderRadius: '12px',
                      textAlign: 'center',
                      border: '1px solid #f1f5f9'
                    }}>
                      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                      <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: item.color,
                        marginBottom: '0.25rem'
                      }}>{item.value}</div>
                      <div style={{
                        fontSize: '0.9rem',
                        color: '#6b7280',
                        fontWeight: '500'
                      }}>{item.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && (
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
                }}>👥 User Management</h2>
                <button className="hover-lift" style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.925rem',
                  fontFamily: 'inherit'
                }}>
                  + Add New User
                </button>
              </div>

              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9'
              }}>
                <div style={{ overflow: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>User</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Email</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Role</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userData.map((user, index) => (
                        <tr key={index} className="hover-lift" style={{
                          borderBottom: '1px solid #f8fafc',
                          transition: 'all 0.3s ease',
                          cursor: 'pointer'
                        }}>
                          <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                              width: '40px',
                              height: '40px',
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontWeight: '600'
                            }}>{user.name[0]}</div>
                            <div>
                              <div style={{ fontWeight: '600', color: '#1f2937' }}>{user.name}</div>
                              <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>{user.phone}</div>
                            </div>
                          </td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{user.email}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{user.role}</td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{
                              background: getStatusColor(user.status) + '20',
                              color: getStatusColor(user.status),
                              padding: '0.5rem 1rem',
                              borderRadius: '20px',
                              fontSize: '0.825rem',
                              fontWeight: '600'
                            }}>{user.status}</span>
                          </td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{new Date(user.joined).toLocaleDateString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VENUES TAB - REMOVED REVENUE AND RATINGS */}
          {activeTab === 'venues' && (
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
                }}>🏢 Venue Management</h2>
                <button className="hover-lift" style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.925rem',
                  fontFamily: 'inherit'
                }}>
                  + Add New Venue
                </button>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem'
              }}>
                {venueData.map((venue, index) => (
                  <div key={venue.id} className="hover-lift card-gradient" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f1f5f9'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '1rem'
                    }}>
                      <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        color: '#1f2937',
                        margin: '0'
                      }}>{venue.name}</h3>
                      <span style={{
                        background: getStatusColor(venue.status) + '20',
                        color: getStatusColor(venue.status),
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.825rem',
                        fontWeight: '600'
                      }}>{venue.status}</span>
                    </div>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr',
                      gap: '0.75rem',
                      marginBottom: '1.5rem',
                      fontSize: '0.925rem'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>📍</span>
                        <span style={{ color: '#1f2937', fontWeight: '500' }}>{venue.location}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>🏢</span>
                        <span style={{ color: '#1f2937', fontWeight: '500' }}>{venue.type}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>👥</span>
                        <span style={{ color: '#1f2937', fontWeight: '500' }}>{venue.capacity} guests</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>💰</span>
                        <span style={{ color: '#10b981', fontWeight: '600' }}>{formatCurrency(venue.pricePerDay)}/day</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>👤</span>
                        <span style={{ color: '#1f2937', fontWeight: '500' }}>{venue.owner}</span>
                      </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Amenities</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {venue.amenities.map((amenity, i) => (
                          <span key={i} style={{
                            background: '#667eea20',
                            color: '#667eea',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '15px',
                            fontSize: '0.825rem',
                            fontWeight: '500'
                          }}>{amenity}</span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleViewVenueDetails(venue)}
                      className="hover-lift"
                      style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        borderRadius: '8px',
                        padding: '0.75rem',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                        fontWeight: '600'
                      }}
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="fade-in-up">
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '2rem'
              }}>⚙️ System Settings</h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '2rem'
              }}>
                {/* General Settings */}
                <div className="hover-lift" style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #f1f5f9'
                }}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '2rem'
                  }}>🔧 General Settings</h3>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '2rem'
                  }}>
                    <div>
                      <label style={{
                        display: 'block',
                        fontWeight: '600',
                        marginBottom: '0.5rem',
                        color: '#1f2937'
                      }}>Platform Name</label>
                      <input
                        type="text"
                        value={platformName}
                        onChange={(e) => setPlatformName(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #e5e7eb',
                          borderRadius: '8px',
                          fontFamily: 'inherit'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{
                        display: 'block',
                        fontWeight: '600',
                        marginBottom: '0.5rem',
                        color: '#1f2937'
                      }}>Contact Email</label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #e5e7eb',
                          borderRadius: '8px',
                          fontFamily: 'inherit'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* System Information */}
                <div className="hover-lift" style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #f1f5f9'
                }}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '2rem'
                  }}>📊 System Information</h3>

                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}>
                    {[
                      { label: 'Version', value: '2.1.0' },
                      { label: 'Last Updated', value: 'October 17, 2025' },
                      { label: 'Database Status', value: 'Connected', color: '#10b981' },
                      { label: 'Server Status', value: 'Online', color: '#10b981' },
                      { label: 'Storage Used', value: '2.4 GB / 10 GB' },
                      { label: 'Active Sessions', value: '142' }
                    ].map((info, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.75rem 0',
                        borderBottom: index < 5 ? '1px solid #f1f5f9' : 'none'
                      }}>
                        <span style={{
                          fontSize: '0.925rem',
                          color: '#6b7280',
                          fontWeight: '500'
                        }}>{info.label}</span>
                        <span style={{
                          fontSize: '0.925rem',
                          fontWeight: '600',
                          color: info.color || '#1f2937'
                        }}>{info.value}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{
                    marginTop: '2rem',
                    display: 'flex',
                    gap: '1rem'
                  }}>
                    <button
                      onClick={handleSaveSettings}
                      className="hover-lift"
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        padding: '0.875rem 1rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '0.925rem',
                        fontFamily: 'inherit'
                      }}
                    >Save Changes</button>
                    <button
                      onClick={handleResetSettings}
                      className="hover-lift"
                      style={{
                        flex: 1,
                        background: 'transparent',
                        border: '2px solid #e5e7eb',
                        borderRadius: '8px',
                        padding: '0.875rem 1rem',
                        cursor: 'pointer',
                        fontSize: '0.925rem',
                        fontWeight: '500',
                        color: '#6b7280'
                      }}
                    >Reset</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Venue Details Modal */}
        {showVenueDetailsModal && selectedVenue && (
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
          }} onClick={() => setShowVenueDetailsModal(false)}>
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
                  🏢 Venue Details
                </h2>
                <button
                  onClick={() => setShowVenueDetailsModal(false)}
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
                background: getStatusColor(selectedVenue.status) + '20',
                color: getStatusColor(selectedVenue.status),
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.825rem',
                fontWeight: '600',
                display: 'inline-block',
                marginBottom: '1rem'
              }}>{selectedVenue.status}</div>

              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '1rem'
              }}>{selectedVenue.name}</h3>

              <div style={{
                background: '#f9fafb',
                padding: '1.5rem',
                borderRadius: '12px',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.2rem' }}>📍</span>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Location</div>
                      <div style={{ fontWeight: '600', color: '#1f2937' }}>{selectedVenue.location}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.2rem' }}>🏢</span>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Type</div>
                      <div style={{ fontWeight: '600', color: '#1f2937' }}>{selectedVenue.type}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.2rem' }}>👥</span>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Capacity</div>
                      <div style={{ fontWeight: '600', color: '#1f2937' }}>{selectedVenue.capacity} guests</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.2rem' }}>💰</span>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Price</div>
                      <div style={{ fontWeight: '600', color: '#10b981' }}>{formatCurrency(selectedVenue.pricePerDay)}/day</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.2rem' }}>👤</span>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Owner</div>
                      <div style={{ fontWeight: '600', color: '#1f2937' }}>{selectedVenue.owner}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{
                background: '#f9fafb',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1.5rem'
              }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.75rem' }}>
                  Amenities
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedVenue.amenities.map((amenity, i) => (
                    <span key={i} style={{
                      background: '#667eea20',
                      color: '#667eea',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '15px',
                      fontSize: '0.825rem',
                      fontWeight: '500'
                    }}>
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setShowVenueDetailsModal(false)}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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

export default AdminDashboard;
