// src/pages/admin/AdminDashboard.js (Updated with Zero Stats)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  
  // All stats set to 0 since no backend is connected
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVenues: 0,
    totalBookings: 0,
    totalRevenue: 0,
    pendingApprovals: 0,
    activeEvents: 0,
    totalAgencies: 0,
    totalOwners: 0,
    totalManagers: 0,
    monthlyGrowth: 0,
    dailyActiveUsers: 0,
    conversionRate: 0
  });

  // Check authentication on component mount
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
  }, [navigate]);

  // Empty arrays for all data since no backend is connected
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [userData, setUserData] = useState([]);
  const [venueData, setVenueData] = useState([]);
  const [userActivities, setUserActivities] = useState([]);
  const [systemAlerts, setSystemAlerts] = useState([]);
  const [analyticsData, setAnalyticsData] = useState({
    monthlyRevenue: [0, 0, 0, 0],
    monthlyBookings: [0, 0, 0, 0],
    userGrowth: [0, 0, 0, 0],
    venueGrowth: [0, 0, 0, 0],
    topVenues: [],
    topAgencies: []
  });

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminUsername');
    localStorage.removeItem('adminLoginTime');
    navigate('/');
  };

  // Helper functions
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': case 'confirmed': case 'active': return '#10B981';
      case 'pending': case 'under review': case 'pending approval': case 'pending payment': return '#F59E0B';
      case 'processing': case 'maintenance': return '#3B82F6';
      case 'rejected': case 'cancelled': case 'failed': case 'suspended': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'create': return '➕';
      case 'update': return '✏️';
      case 'approve': return '✅';
      case 'cancel': return '❌';
      case 'payment': return '💰';
      case 'modify': return '🔧';
      default: return '📝';
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      case 'alert': return '🚨';
      case 'success': return '✅';
      default: return '📢';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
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
            border: '4px solid rgba(255, 215, 0, 0.3)',
            borderTop: '4px solid #FFD700',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <p style={{ fontSize: '1.2rem', color: '#FFD700' }}>Verifying admin access...</p>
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

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      fontFamily: '"Inter", sans-serif',
      color: 'white'
    }}>
      {/* Admin Header */}
      <header style={{
        background: 'rgba(15, 15, 35, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '2px solid rgba(255, 215, 0, 0.3)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: '0',
        zIndex: '1000'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 25px rgba(255, 215, 0, 0.4)'
          }}>
            <span style={{ fontSize: '1.8rem' }}>⚡</span>
          </div>
          <div>
            <h1 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              margin: '0',
              background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Admin Dashboard</h1>
            <p style={{
              fontSize: '0.8rem',
              color: 'rgba(255, 215, 0, 0.8)',
              margin: '0',
              fontWeight: '500'
            }}>Eventify Control Center</p>
          </div>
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
            background: 'rgba(255, 215, 0, 0.1)',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            border: '1px solid rgba(255, 215, 0, 0.3)'
          }}>
            <span style={{ fontSize: '1rem' }}>🔔</span>
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#FFD700' }}>
              0 Alerts
            </span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(16, 185, 129, 0.1)',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            border: '1px solid rgba(16, 185, 129, 0.3)'
          }}>
            <span style={{ fontSize: '1rem' }}>👤</span>
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#10B981' }}>
              {localStorage.getItem('adminUsername') || 'admin'}
            </span>
          </div>
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '2px solid rgba(239, 68, 68, 0.5)',
              color: '#EF4444',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(239, 68, 68, 0.2)';
              e.target.style.borderColor = '#EF4444';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(239, 68, 68, 0.1)';
              e.target.style.borderColor = 'rgba(239, 68, 68, 0.5)';
            }}
          >
            🚪 Logout
          </button>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'transparent',
              border: '2px solid rgba(255, 215, 0, 0.5)',
              color: '#FFD700',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 215, 0, 0.1)';
              e.target.style.borderColor = '#FFD700';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.borderColor = 'rgba(255, 215, 0, 0.5)';
            }}
          >
            🏠 Back to Site
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 90px)' }}>
        {/* Sidebar Navigation */}
        <div style={{
          width: '280px',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRight: '1px solid rgba(255, 215, 0, 0.2)',
          padding: '2rem 0',
          overflowY: 'auto'
        }}>
          {[
            { id: 'overview', icon: '📊', name: 'Overview', desc: 'Dashboard Stats' },
            { id: 'transactions', icon: '💰', name: 'Transactions', desc: 'Payment History' },
            { id: 'bookings', icon: '📅', name: 'Bookings', desc: 'Event Management' },
            { id: 'users', icon: '👥', name: 'Users', desc: 'User Management' },
            { id: 'venues', icon: '🏢', name: 'Venues', desc: 'Property Control' },
            { id: 'activities', icon: '📝', name: 'Activities', desc: 'User Actions' },
            { id: 'analytics', icon: '📈', name: 'Analytics', desc: 'Performance Data' },
            { id: 'settings', icon: '⚙️', name: 'Settings', desc: 'System Config' }
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                padding: '1rem 2rem',
                cursor: 'pointer',
                borderLeft: activeTab === item.id ? '4px solid #FFD700' : '4px solid transparent',
                background: activeTab === item.id ? 'rgba(255, 215, 0, 0.1)' : 'transparent',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== item.id) {
                  e.target.style.background = 'rgba(255, 215, 0, 0.05)';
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
                <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
                <div>
                  <div style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: activeTab === item.id ? '#FFD700' : 'white'
                  }}>{item.name}</div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.6)'
                  }}>{item.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={{
          flex: '1',
          padding: '2rem',
          overflow: 'auto',
          maxHeight: 'calc(100vh - 90px)'
        }}>
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '2rem',
                color: 'white'
              }}>System Overview</h2>

              {/* Enhanced Stats Grid - All Zero */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                marginBottom: '3rem'
              }}>
                {[
                  { title: 'Total Users', value: '0', icon: '👥', color: '#3B82F6', change: '0%', subtext: '0 daily active' },
                  { title: 'Total Venues', value: '0', icon: '🏢', color: '#10B981', change: '0%', subtext: '0 active venues' },
                  { title: 'Total Bookings', value: '0', icon: '📅', color: '#F59E0B', change: '0%', subtext: '0 active events' },
                  { title: 'Revenue', value: '₹0', icon: '💰', color: '#EF4444', change: '0%', subtext: '₹0 this month' },
                  { title: 'Pending Approvals', value: '0', icon: '⏳', color: '#8B5CF6', change: '0%', subtext: 'No pending items' },
                  { title: 'Growth Rate', value: '0%', icon: '📈', color: '#EC4899', change: '0%', subtext: 'Monthly growth' }
                ].map((stat, index) => (
                  <div
                    key={index}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: `1px solid ${stat.color}40`,
                      borderRadius: '15px',
                      padding: '2rem',
                      backdropFilter: 'blur(10px)',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-5px)';
                      e.target.style.boxShadow = `0 15px 40px ${stat.color}30`;
                      e.target.style.borderColor = `${stat.color}80`;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                      e.target.style.borderColor = `${stat.color}40`;
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: '-10px',
                      right: '-10px',
                      width: '60px',
                      height: '60px',
                      background: `${stat.color}20`,
                      borderRadius: '50%',
                      filter: 'blur(15px)'
                    }} />
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.5rem'
                    }}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        background: `${stat.color}20`,
                        borderRadius: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.8rem',
                        border: `1px solid ${stat.color}40`
                      }}>{stat.icon}</div>
                      <div style={{
                        background: 'rgba(107, 114, 128, 0.2)',
                        color: '#6B7280',
                        padding: '0.4rem 0.8rem',
                        borderRadius: '15px',
                        fontSize: '0.8rem',
                        fontWeight: '700'
                      }}>{stat.change}</div>
                    </div>
                    <div style={{
                      fontSize: '2.5rem',
                      fontWeight: '800',
                      color: stat.color,
                      marginBottom: '0.5rem'
                    }}>{stat.value}</div>
                    <div style={{
                      fontSize: '1rem',
                      color: 'white',
                      marginBottom: '0.5rem',
                      fontWeight: '600'
                    }}>{stat.title}</div>
                    <div style={{
                      fontSize: '0.8rem',
                      color: 'rgba(255,255,255,0.7)'
                    }}>{stat.subtext}</div>
                  </div>
                ))}
              </div>

              {/* No Data Message */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 215, 0, 0.3)',
                borderRadius: '15px',
                padding: '3rem',
                backdropFilter: 'blur(10px)',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '4rem',
                  marginBottom: '1rem'
                }}>📊</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  marginBottom: '1rem',
                  color: '#FFD700'
                }}>No Data Available</h3>
                <p style={{
                  fontSize: '1rem',
                  color: 'rgba(255,255,255,0.8)',
                  maxWidth: '500px',
                  margin: '0 auto',
                  lineHeight: '1.6'
                }}>
                  The admin dashboard is ready but no backend is connected yet. 
                  All statistics will appear here once the database and API are integrated.
                </p>
                <div style={{
                  marginTop: '2rem',
                  padding: '1rem 2rem',
                  background: 'rgba(74, 144, 226, 0.1)',
                  border: '1px solid rgba(74, 144, 226, 0.3)',
                  borderRadius: '12px',
                  display: 'inline-block'
                }}>
                  <span style={{
                    color: '#4A90E2',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}>
                    🔌 Backend Integration Required
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* All Other Tabs Show No Data */}
          {activeTab !== 'overview' && (
            <div>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '2rem',
                color: 'white'
              }}>
                {activeTab === 'transactions' && 'Transaction History'}
                {activeTab === 'bookings' && 'Booking Management'}
                {activeTab === 'users' && 'User Management'}
                {activeTab === 'venues' && 'Venue Management'}
                {activeTab === 'activities' && 'User Activities'}
                {activeTab === 'analytics' && 'Analytics & Reports'}
                {activeTab === 'settings' && 'System Settings'}
              </h2>

              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 215, 0, 0.3)',
                borderRadius: '15px',
                padding: '4rem 2rem',
                backdropFilter: 'blur(10px)',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '5rem',
                  marginBottom: '1.5rem',
                  opacity: '0.7'
                }}>
                  {activeTab === 'transactions' && '💰'}
                  {activeTab === 'bookings' && '📅'}
                  {activeTab === 'users' && '👥'}
                  {activeTab === 'venues' && '🏢'}
                  {activeTab === 'activities' && '📝'}
                  {activeTab === 'analytics' && '📈'}
                  {activeTab === 'settings' && '⚙️'}
                </div>
                <h3 style={{
                  fontSize: '1.8rem',
                  fontWeight: '700',
                  marginBottom: '1rem',
                  color: 'white'
                }}>No Data Available</h3>
                <p style={{
                  fontSize: '1.1rem',
                  color: 'rgba(255,255,255,0.8)',
                  maxWidth: '600px',
                  margin: '0 auto 2rem auto',
                  lineHeight: '1.6'
                }}>
                  This section will be populated with real data once the backend API is connected. 
                  The interface is ready to display all {' '}
                  {activeTab === 'transactions' && 'payment transactions, refunds, and commission data'}
                  {activeTab === 'bookings' && 'event bookings, confirmations, and booking management features'}
                  {activeTab === 'users' && 'user accounts, profiles, and user management tools'}
                  {activeTab === 'venues' && 'venue listings, property details, and venue management options'}
                  {activeTab === 'activities' && 'user activity logs, system events, and action tracking'}
                  {activeTab === 'analytics' && 'performance metrics, charts, and business intelligence reports'}
                  {activeTab === 'settings' && 'system configuration options, user permissions, and platform settings'}
                  .
                </p>
                <div style={{
                  padding: '1rem 2rem',
                  background: 'rgba(107, 114, 128, 0.1)',
                  border: '1px solid rgba(107, 114, 128, 0.3)',
                  borderRadius: '12px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{ fontSize: '1.2rem' }}>🔧</span>
                  <span style={{
                    color: '#9CA3AF',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}>
                    Awaiting Backend Integration
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
