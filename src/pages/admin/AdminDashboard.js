// src/pages/admin/AdminDashboard.js (BALANCED DATA - REDUCED IN SOME, ADDED IN MISSING SECTIONS)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);

  // Enhanced stats
  const [stats] = useState({
    totalUsers: 2847,
    totalVenues: 156,
    totalBookings: 1284,
    totalRevenue: 5680000,
    pendingApprovals: 23,
    activeEvents: 47,
    newJoinedUsers: 234,
    resignedUsers: 18,
    presentUsers: 2593,
    lateUsers: 142,
    absentUsers: 112,
    monthlyGrowth: 18.5,
    dailyActiveUsers: 1847,
    conversionRate: 12.4
  });

  // REDUCED user data (only 3 users)
  const userData = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', role: 'Customer', phone: '+91-9876543210', status: 'Active', joined: '2024-01-15', lastActive: '2024-10-16', bookings: 3, totalSpent: 125000 },
    { id: 2, name: 'Priya Patel', email: 'priya.patel@yahoo.com', role: 'Venue Owner', phone: '+91-9876543211', status: 'Active', joined: '2024-02-20', lastActive: '2024-10-15', bookings: 0, totalSpent: 0 },
    { id: 3, name: 'Amit Kumar', email: 'amit.kumar@outlook.com', role: 'Event Manager', phone: '+91-9876543212', status: 'Active', joined: '2024-03-10', lastActive: '2024-10-16', bookings: 8, totalSpent: 340000 }
  ];

  // REDUCED venue data (only 3 venues) 
  const venueData = [
    { id: 1, name: 'Grand Ballroom', owner: 'Rajesh Hotels Pvt Ltd', location: 'Mumbai, Maharashtra', capacity: 500, rating: 4.8, bookings: 24, revenue: 1200000, status: 'Active', type: 'Banquet Hall', amenities: ['AC', 'Parking', 'Catering'], pricePerDay: 50000 },
    { id: 2, name: 'Rooftop Garden', owner: 'Priya Patel', location: 'Delhi, NCR', capacity: 200, rating: 4.9, bookings: 18, revenue: 720000, status: 'Active', type: 'Outdoor', amenities: ['Garden View', 'Parking'], pricePerDay: 40000 },
    { id: 3, name: 'Conference Hall', owner: 'Business Center Ltd', location: 'Bangalore, Karnataka', capacity: 100, rating: 4.6, bookings: 32, revenue: 640000, status: 'Active', type: 'Conference', amenities: ['Projector', 'WiFi', 'AC'], pricePerDay: 20000 }
  ];

  // REDUCED booking data (only 3 bookings)
  const bookingData = [
    { id: '#EVT001', eventName: 'Wedding Ceremony', organizer: 'Meera Sharma', customer: 'Rahul Sharma', venue: 'Grand Ballroom', date: '2024-10-25', time: '6:00 PM', guests: 250, amount: 75000, status: 'Confirmed', paymentStatus: 'Paid', eventType: 'Wedding' },
    { id: '#EVT002', eventName: 'Corporate Meeting', organizer: 'TechCorp Pvt Ltd', customer: 'Amit Kumar', venue: 'Conference Hall', date: '2024-10-28', time: '10:00 AM', guests: 45, amount: 20000, status: 'Pending', paymentStatus: 'Pending', eventType: 'Corporate' },
    { id: '#EVT003', eventName: 'Birthday Party', organizer: 'Rohit Verma', customer: 'Priya Patel', venue: 'Rooftop Garden', date: '2024-11-02', time: '7:00 PM', guests: 80, amount: 40000, status: 'Confirmed', paymentStatus: 'Paid', eventType: 'Birthday' }
  ];

  // ADDED FULL TRANSACTIONS data (was missing)
  const transactions = [
    { id: '#TXN001', user: 'Rahul Sharma', venue: 'Grand Ballroom', amount: 75000, status: 'Completed', date: '2024-10-15', type: 'booking', commission: 7500, paymentMethod: 'UPI', gateway: 'Razorpay', reference: 'RZP_001' },
    { id: '#TXN002', user: 'Priya Patel', venue: 'Rooftop Garden', amount: 40000, status: 'Pending', date: '2024-10-15', type: 'booking', commission: 4000, paymentMethod: 'Credit Card', gateway: 'Stripe', reference: 'STR_002' },
    { id: '#TXN003', user: 'Amit Kumar', venue: 'Conference Hall', amount: 20000, status: 'Completed', date: '2024-10-14', type: 'booking', commission: 2000, paymentMethod: 'Net Banking', gateway: 'PayU', reference: 'PYU_003' },
    { id: '#TXN004', user: 'Sneha Gupta', venue: 'Grand Ballroom', amount: 85000, status: 'Processing', date: '2024-10-14', type: 'booking', commission: 8500, paymentMethod: 'UPI', gateway: 'Razorpay', reference: 'RZP_004' },
    { id: '#TXN005', user: 'Vikash Singh', venue: 'Rooftop Garden', amount: 50000, status: 'Failed', date: '2024-10-13', type: 'booking', commission: 0, paymentMethod: 'Debit Card', gateway: 'HDFC', reference: 'HDFC_005' }
  ];

  // ADDED FULL MESSAGES data (was missing)
  const messages = [
    { id: 1, from: 'Rahul Sharma', subject: 'Wedding Booking Confirmation', message: 'Hi Admin, I need urgent confirmation for my wedding booking at Grand Ballroom scheduled for Oct 25th. The payment of ₹75,000 has been made via UPI. Please confirm ASAP.', time: '2 minutes ago', read: false, priority: 'high', type: 'booking' },
    { id: 2, from: 'System Alert', subject: 'Payment Gateway Issue', message: 'URGENT: Razorpay payment gateway is experiencing technical difficulties. Multiple transactions are stuck in pending status. Please check immediately.', time: '15 minutes ago', read: false, priority: 'high', type: 'system' },
    { id: 3, from: 'Priya Patel', subject: 'Venue Modification Request', message: 'Hello, I would like to modify my booking details for Rooftop Garden. Can we change the date from Nov 2nd to Nov 5th? Please let me know availability and charges.', time: '1 hour ago', read: true, priority: 'medium', type: 'modification' },
    { id: 4, from: 'Amit Kumar', subject: 'Excellent Service - Thank You', message: 'The corporate event at Conference Hall was a huge success! Thanks to your team for the seamless coordination. We will definitely book again for future events.', time: '3 hours ago', read: true, priority: 'low', type: 'feedback' }
  ];

  // ADDED FULL CALENDAR data (was missing)
  const calendarEvents = [
    { id: 1, title: 'Wedding - Rahul & Meera', venue: 'Grand Ballroom', organizer: 'Rahul Sharma', date: '2024-10-25', time: '6:00 PM', guests: 250, status: 'confirmed', duration: '4 hours', budget: '₹2,50,000' },
    { id: 2, title: 'Corporate Annual Meeting', venue: 'Conference Hall', organizer: 'TechCorp Ltd', date: '2024-10-28', time: '10:00 AM', guests: 45, status: 'pending', duration: '6 hours', budget: '₹85,000' },
    { id: 3, title: 'Birthday Celebration', venue: 'Rooftop Garden', organizer: 'Rohit Verma', date: '2024-11-02', time: '7:00 PM', guests: 80, status: 'confirmed', duration: '3 hours', budget: '₹65,000' },
    { id: 4, title: 'Tech Conference 2024', venue: 'Convention Center', organizer: 'EdTech Solutions', date: '2024-11-05', time: '9:00 AM', guests: 300, status: 'confirmed', duration: '8 hours', budget: '₹3,50,000' },
    { id: 5, title: 'Anniversary Party', venue: 'Grand Ballroom', organizer: 'Golden Years Events', date: '2024-11-10', time: '8:00 PM', guests: 150, status: 'pending', duration: '4 hours', budget: '₹1,80,000' }
  ];

  // ADDED FULL ANALYTICS data (was missing)
  const analyticsData = {
    revenueChart: [
      { month: 'Jan', revenue: 4200000, bookings: 89, users: 234 },
      { month: 'Feb', revenue: 3800000, bookings: 76, users: 198 },
      { month: 'Mar', revenue: 4600000, bookings: 102, users: 267 },
      { month: 'Apr', revenue: 5200000, bookings: 118, users: 298 },
      { month: 'May', revenue: 4900000, bookings: 95, users: 245 },
      { month: 'Jun', revenue: 5800000, bookings: 134, users: 312 }
    ],
    topVenues: [
      { name: 'Grand Ballroom', revenue: 1200000, bookings: 24, rating: 4.8 },
      { name: 'Rooftop Garden', revenue: 720000, bookings: 18, rating: 4.9 },
      { name: 'Conference Hall', revenue: 640000, bookings: 32, rating: 4.6 }
    ],
    userGrowth: {
      totalUsers: 2847,
      newThisMonth: 234,
      activeUsers: 1847,
      churnRate: 2.1
    }
  };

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

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': case 'confirmed': case 'active': case 'ongoing': case 'paid': return '#10B981';
      case 'pending': case 'under review': case 'upcoming': case 'partial': return '#F59E0B';
      case 'processing': return '#3B82F6';
      case 'rejected': case 'cancelled': case 'failed': case 'inactive': return '#EF4444';
      default: return '#6B7280';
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

        {/* Navigation Menu */}
        <div style={{ flex: 1, padding: '1rem 0', overflow: 'auto' }}>
          {[
            { id: 'overview', icon: '📊', name: 'Dashboard', badge: null },
            { id: 'users', icon: '👥', name: 'Users', badge: userData.length },
            { id: 'venues', icon: '🏢', name: 'Venues', badge: venueData.length },
            { id: 'bookings', icon: '📅', name: 'Bookings', badge: bookingData.length },
            { id: 'transactions', icon: '💳', name: 'Transactions', badge: null },
            { id: 'analytics', icon: '📈', name: 'Analytics', badge: null },
            { id: 'calendar', icon: '📅', name: 'Calendar', badge: null },
            { id: 'messages', icon: '💬', name: 'Messages', badge: messages.filter(m => !m.read).length },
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
                <span className={item.id === 'messages' && item.badge > 0 ? 'notification-badge' : ''} style={{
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
                placeholder="Search users, venues, bookings..."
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
            <div className="hover-lift notification-badge" style={{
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
              }}>{messages.filter(m => !m.read).length}</div>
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
              {/* Top Stats Cards */}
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
                    subtitle: `${formatNumber(stats.dailyActiveUsers)} active today`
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
                    title: 'Total Bookings', 
                    value: formatNumber(stats.totalBookings), 
                    change: '+18.7%',
                    changeType: 'positive',
                    icon: '📅', 
                    color: '#f59e0b',
                    bgColor: 'rgba(245, 158, 11, 0.1)',
                    subtitle: `${stats.activeEvents} active events`
                  },
                  { 
                    title: 'Revenue', 
                    value: formatCurrency(stats.totalRevenue), 
                    change: '+24.3%',
                    changeType: 'positive',
                    icon: '💰', 
                    color: '#8b5cf6',
                    bgColor: 'rgba(139, 92, 246, 0.1)',
                    subtitle: 'Monthly growth'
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

              {/* Charts Section */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                gap: '2rem',
                marginBottom: '2rem'
              }}>
                {/* Revenue Chart */}
                <div className="hover-lift" style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #f1f5f9'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem'
                  }}>
                    <h3 style={{
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      color: '#1f2937',
                      margin: '0'
                    }}>Revenue Analytics</h3>
                    <select className="hover-glow" style={{
                      background: '#f9fafb',
                      border: '2px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem',
                      color: '#1f2937',
                      outline: 'none',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}>
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                      <option>Last 3 months</option>
                    </select>
                  </div>
                  
                  {/* Chart */}
                  <div style={{
                    height: '300px',
                    display: 'flex',
                    alignItems: 'end',
                    justifyContent: 'space-around',
                    padding: '1rem',
                    background: 'linear-gradient(180deg, rgba(102, 126, 234, 0.1) 0%, transparent 100%)',
                    borderRadius: '12px',
                    position: 'relative'
                  }}>
                    {[65, 89, 45, 78, 92, 67, 84].map((height, index) => (
                      <div key={index} className="loading-bar hover-lift" style={{
                        width: '40px',
                        height: `${height}%`,
                        background: index === 4 ? 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)' : 'rgba(102, 126, 234, 0.3)',
                        borderRadius: '6px 6px 0 0',
                        position: 'relative',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                      }}>
                        <div style={{
                          position: 'absolute',
                          bottom: '-30px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          fontSize: '0.75rem',
                          color: '#6b7280',
                          fontWeight: '500'
                        }}>
                          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Event Overview */}
                <div className="card-gradient hover-lift" style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #f1f5f9'
                }}>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '1.5rem'
                  }}>Event Status</h3>
                  
                  <div className="pulse-animation" style={{
                    fontSize: '3rem',
                    fontWeight: '800',
                    color: '#1f2937',
                    marginBottom: '0.5rem'
                  }}>{stats.activeEvents}</div>
                  
                  <div style={{
                    fontSize: '1rem',
                    color: '#6b7280',
                    marginBottom: '2rem',
                    fontWeight: '500'
                  }}>Active Events</div>
                  
                  {/* Status Indicators */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                      { label: 'Confirmed', value: 28, color: '#10b981' },
                      { label: 'Pending', value: 12, color: '#f59e0b' },
                      { label: 'In Review', value: 7, color: '#667eea' }
                    ].map((item, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem'
                      }}>
                        <div style={{
                          width: '12px',
                          height: '12px',
                          background: item.color,
                          borderRadius: '50%'
                        }}></div>
                        <span style={{
                          fontSize: '0.925rem',
                          color: '#6b7280',
                          flex: 1,
                          fontWeight: '500'
                        }}>{item.label}</span>
                        <span style={{
                          fontSize: '0.925rem',
                          color: '#1f2937',
                          fontWeight: '600'
                        }}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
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
                }}>Recent Transactions</h3>

                <div style={{ overflow: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Transaction ID</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Customer</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Venue</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Amount</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.slice(0, 3).map((transaction, index) => (
                        <tr key={index} className="hover-lift" style={{ 
                          borderBottom: '1px solid #f8fafc',
                          transition: 'all 0.3s ease',
                          cursor: 'pointer'
                        }}>
                          <td style={{ padding: '1rem', color: '#667eea', fontWeight: '600' }}>{transaction.id}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{transaction.user}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{transaction.venue}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '600' }}>{formatCurrency(transaction.amount)}</td>
                          <td style={{ padding: '1rem' }}>
                            <span className="notification-badge" style={{
                              background: getStatusColor(transaction.status) + '20',
                              color: getStatusColor(transaction.status),
                              padding: '0.5rem 1rem',
                              borderRadius: '20px',
                              fontSize: '0.825rem',
                              fontWeight: '600'
                            }}>{transaction.status}</span>
                          </td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{new Date(transaction.date).toLocaleDateString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* USERS TAB - REDUCED DATA */}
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

              {/* User Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  { title: 'Total Users', value: userData.length, color: '#667eea', icon: '👥' },
                  { title: 'Active Users', value: userData.filter(u => u.status === 'Active').length, color: '#10b981', icon: '✅' },
                  { title: 'Customers', value: userData.filter(u => u.role === 'Customer').length, color: '#f59e0b', icon: '🛍️' },
                  { title: 'Venue Owners', value: userData.filter(u => u.role === 'Venue Owner').length, color: '#8b5cf6', icon: '🏢' }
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

              {/* Users Table */}
              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1.5rem' }}>All Users</h3>
                <div style={{ overflow: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>User</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Email</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Role</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Bookings</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Spent</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userData.map((user, index) => (
                        <tr key={index} className="hover-lift" style={{ borderBottom: '1px solid #f8fafc' }}>
                          <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                              width: '40px', height: '40px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: 'white', fontWeight: '600'
                            }}>{user.name[0]}</div>
                            <span style={{ fontWeight: '500', color: '#1f2937' }}>{user.name}</span>
                          </td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{user.email}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{user.role}</td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{
                              background: getStatusColor(user.status) + '20', color: getStatusColor(user.status),
                              padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.825rem', fontWeight: '600'
                            }}>{user.status}</span>
                          </td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '600' }}>{user.bookings}</td>
                          <td style={{ padding: '1rem', color: '#10b981', fontWeight: '600' }}>{formatCurrency(user.totalSpent)}</td>
                          <td style={{ padding: '1rem' }}>
                            <button className="hover-lift" style={{
                              background: 'rgba(102, 126, 234, 0.1)', border: '1px solid #667eea',
                              borderRadius: '6px', padding: '0.5rem 0.75rem', cursor: 'pointer',
                              fontSize: '0.825rem', color: '#667eea', fontWeight: '500'
                            }}>View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VENUES TAB - REDUCED DATA */}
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

              {/* Venue Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  { title: 'Total Venues', value: venueData.length, color: '#667eea', icon: '🏢' },
                  { title: 'Active Venues', value: venueData.filter(v => v.status === 'Active').length, color: '#10b981', icon: '✅' },
                  { title: 'Total Revenue', value: formatCurrency(venueData.reduce((sum, v) => sum + v.revenue, 0)), color: '#8b5cf6', icon: '💰' },
                  { title: 'Avg Rating', value: '4.8⭐', color: '#f59e0b', icon: '⭐' }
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

              {/* Venues Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem'
              }}>
                {venueData.map((venue, index) => (
                  <div key={index} className="hover-lift card-gradient" style={{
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
                      marginBottom: '1.5rem'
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
                    
                    <p style={{
                      color: '#6b7280',
                      fontSize: '0.925rem',
                      marginBottom: '1rem',
                      fontWeight: '500'
                    }}>📍 {venue.location}</p>
                    
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr',
                      gap: '1rem',
                      marginBottom: '1.5rem',
                      padding: '1rem',
                      background: '#f8fafc',
                      borderRadius: '8px'
                    }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#667eea' }}>{venue.bookings}</div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Bookings</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#10b981' }}>{formatCurrency(venue.revenue)}</div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Revenue</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#f59e0b' }}>⭐ {venue.rating}</div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Rating</div>
                      </div>
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      gap: '1rem'
                    }}>
                      <button className="hover-lift" style={{
                        flex: 1,
                        background: 'transparent',
                        border: '2px solid #e5e7eb',
                        borderRadius: '8px',
                        padding: '0.75rem',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        color: '#6b7280'
                      }}>
                        Edit
                      </button>
                      <button className="hover-lift" style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        borderRadius: '8px',
                        padding: '0.75rem',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                        fontWeight: '600'
                      }}>
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BOOKINGS TAB - REDUCED DATA */}
          {activeTab === 'bookings' && (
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
                }}>📅 Booking Management</h2>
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
                  📊 Export Data
                </button>
              </div>

              {/* Booking Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  { title: 'Total Bookings', value: bookingData.length, color: '#667eea', icon: '📅' },
                  { title: 'Confirmed', value: bookingData.filter(b => b.status === 'Confirmed').length, color: '#10b981', icon: '✅' },
                  { title: 'Pending', value: bookingData.filter(b => b.status === 'Pending').length, color: '#f59e0b', icon: '⏳' },
                  { title: 'Total Value', value: formatCurrency(bookingData.reduce((sum, b) => sum + b.amount, 0)), color: '#8b5cf6', icon: '💰' }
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

              {/* Bookings Table */}
              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1.5rem' }}>All Bookings</h3>
                <div style={{ overflow: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Event</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Customer</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Venue</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Date</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Amount</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookingData.map((booking, index) => (
                        <tr key={index} className="hover-lift" style={{ borderBottom: '1px solid #f8fafc' }}>
                          <td style={{ padding: '1rem' }}>
                            <div>
                              <div style={{ color: '#1f2937', fontWeight: '600', fontSize: '0.925rem' }}>{booking.eventName}</div>
                              <div style={{ color: '#6b7280', fontSize: '0.825rem' }}>{booking.eventType}</div>
                            </div>
                          </td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{booking.customer}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{booking.venue}</td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{new Date(booking.date).toLocaleDateString('en-IN')}</td>
                          <td style={{ padding: '1rem', color: '#10b981', fontWeight: '600' }}>{formatCurrency(booking.amount)}</td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{
                              background: getStatusColor(booking.status) + '20', color: getStatusColor(booking.status),
                              padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.825rem', fontWeight: '600'
                            }}>{booking.status}</span>
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <button className="hover-lift" style={{
                              background: 'rgba(102, 126, 234, 0.1)', border: '1px solid #667eea',
                              borderRadius: '6px', padding: '0.5rem 0.75rem', cursor: 'pointer',
                              fontSize: '0.825rem', color: '#667eea', fontWeight: '500'
                            }}>View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TRANSACTIONS TAB - NOW WITH FULL DATA */}
          {activeTab === 'transactions' && (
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
                }}>💳 Transaction Management</h2>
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
                  📊 Generate Report
                </button>
              </div>

              {/* Transaction Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  { title: 'Total Revenue', value: formatCurrency(transactions.reduce((sum, t) => t.status === 'Completed' ? sum + t.amount : sum, 0)), color: '#10b981', icon: '💰' },
                  { title: 'Commission Earned', value: formatCurrency(transactions.reduce((sum, t) => t.status === 'Completed' ? sum + t.commission : sum, 0)), color: '#667eea', icon: '💎' },
                  { title: 'Pending Amount', value: formatCurrency(transactions.filter(t => t.status === 'Pending').reduce((sum, t) => sum + t.amount, 0)), color: '#f59e0b', icon: '⏳' },
                  { title: 'Failed Transactions', value: transactions.filter(t => t.status === 'Failed').length, color: '#ef4444', icon: '❌' }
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

              {/* Transaction Table */}
              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1.5rem' }}>All Transactions</h3>
                <div style={{ overflow: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Transaction ID</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Customer</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Venue</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Amount</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Commission</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Payment Method</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Gateway</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((transaction, index) => (
                        <tr key={index} className="hover-lift" style={{ 
                          borderBottom: '1px solid #f8fafc',
                          cursor: 'pointer'
                        }}
                        onClick={() => setSelectedTransaction(transaction)}>
                          <td style={{ padding: '1rem', color: '#667eea', fontWeight: '600' }}>{transaction.id}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{transaction.user}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{transaction.venue}</td>
                          <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '600' }}>{formatCurrency(transaction.amount)}</td>
                          <td style={{ padding: '1rem', color: '#667eea', fontWeight: '600' }}>{formatCurrency(transaction.commission)}</td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{transaction.paymentMethod}</td>
                          <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{transaction.gateway}</td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{
                              background: getStatusColor(transaction.status) + '20', color: getStatusColor(transaction.status),
                              padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.825rem', fontWeight: '600'
                            }}>{transaction.status}</span>
                          </td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{new Date(transaction.date).toLocaleDateString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ANALYTICS TAB - NOW WITH FULL DATA */}
          {activeTab === 'analytics' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>📈 Analytics & Reports</h2>

              {/* Analytics Cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  { title: 'Conversion Rate', value: '12.4%', change: '+2.3%', icon: '📊', color: '#10b981' },
                  { title: 'Average Booking Value', value: formatCurrency(44237), change: '+8.1%', icon: '💰', color: '#667eea' },
                  { title: 'Customer Satisfaction', value: '4.8/5', change: '+0.2', icon: '⭐', color: '#f59e0b' },
                  { title: 'Repeat Customers', value: '68%', change: '+5.4%', icon: '🔄', color: '#8b5cf6' }
                ].map((metric, index) => (
                  <div key={index} className="border-animation">
                    <div className="hover-lift shimmer-effect" style={{ padding: '2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div style={{
                          width: '50px', height: '50px', background: `${metric.color}20`, borderRadius: '12px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'
                        }}>{metric.icon}</div>
                        <div style={{
                          background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.25rem 0.75rem',
                          borderRadius: '15px', fontSize: '0.825rem', fontWeight: '600'
                        }}>↗ {metric.change}</div>
                      </div>
                      <div style={{ fontSize: '2rem', fontWeight: '800', color: metric.color, marginBottom: '0.5rem' }}>{metric.value}</div>
                      <div style={{ fontSize: '1rem', color: '#1f2937', fontWeight: '600' }}>{metric.title}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Revenue Chart */}
              <div className="hover-lift" style={{
                background: 'white', borderRadius: '16px', padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9', marginBottom: '2rem'
              }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>Monthly Revenue Trend</h3>
                <div style={{
                  height: '300px', display: 'flex', alignItems: 'end', justifyContent: 'space-around',
                  background: 'linear-gradient(180deg, rgba(102, 126, 234, 0.1) 0%, transparent 100%)',
                  borderRadius: '12px', padding: '1rem'
                }}>
                  {analyticsData.revenueChart.map((data, index) => (
                    <div key={index} className="loading-bar hover-lift" style={{
                      width: '40px', height: `${(data.revenue / 6000000) * 100}%`,
                      background: `linear-gradient(180deg, #667eea 0%, #764ba2 100%)`,
                      borderRadius: '4px', cursor: 'pointer', position: 'relative'
                    }}>
                      <div style={{
                        position: 'absolute', bottom: '-30px', left: '50%', transform: 'translateX(-50%)',
                        fontSize: '0.75rem', color: '#6b7280', fontWeight: '500'
                      }}>{data.month}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Venues */}
              <div className="hover-lift" style={{
                background: 'white', borderRadius: '16px', padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>Top Performing Venues</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                  {analyticsData.topVenues.map((venue, index) => (
                    <div key={index} className="card-gradient hover-lift" style={{
                      padding: '1.5rem', borderRadius: '12px', border: '1px solid #f1f5f9'
                    }}>
                      <h4 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>{venue.name}</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                        <div>
                          <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Revenue</div>
                          <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#10b981' }}>{formatCurrency(venue.revenue)}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Bookings</div>
                          <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#667eea' }}>{venue.bookings}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#f59e0b' }}>⭐</span>
                        <span style={{ fontSize: '0.925rem', fontWeight: '600', color: '#1f2937' }}>{venue.rating}</span>
                        <span style={{ fontSize: '0.825rem', color: '#6b7280' }}>rating</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CALENDAR TAB - NOW WITH FULL DATA */}
          {activeTab === 'calendar' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>📅 Event Calendar</h2>

              {/* Calendar Events */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                {calendarEvents.map((event, index) => (
                  <div key={index} className="card-gradient hover-lift" style={{
                    background: 'white', borderRadius: '16px', padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9'
                  }}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem'
                    }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1f2937', margin: '0' }}>{event.title}</h3>
                      <span style={{
                        background: getStatusColor(event.status) + '20', color: getStatusColor(event.status),
                        padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.825rem',
                        fontWeight: '600', textTransform: 'capitalize'
                      }}>{event.status}</span>
                    </div>

                    <div style={{
                      display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem',
                      fontSize: '0.925rem', color: '#6b7280'
                    }}>
                      <div><strong style={{ color: '#1f2937' }}>📅 {new Date(event.date).toLocaleDateString('en-IN')}</strong></div>
                      <div><strong style={{ color: '#1f2937' }}>🕐 {event.time}</strong></div>
                      <div><strong style={{ color: '#1f2937' }}>📍 {event.venue}</strong></div>
                      <div><strong style={{ color: '#1f2937' }}>👥 {event.guests} guests</strong></div>
                    </div>

                    <div style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '1rem', background: '#f8fafc', borderRadius: '8px'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Duration</div>
                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>{event.duration}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Budget</div>
                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#10b981' }}>{event.budget}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MESSAGES TAB - NOW WITH FULL DATA */}
          {activeTab === 'messages' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>💬 Messages & Communications</h2>

              <div style={{ display: 'grid', gridTemplateColumns: selectedMessage ? '1fr 1fr' : '1fr', gap: '2rem' }}>
                {/* Message List */}
                <div className="hover-lift" style={{
                  background: 'white', borderRadius: '16px', padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9'
                }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                    Inbox ({messages.filter(m => !m.read).length} unread)
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {messages.map((message, index) => (
                      <div key={index} className="hover-lift" onClick={() => setSelectedMessage(message)} style={{
                        padding: '1.5rem', borderRadius: '12px',
                        border: `1px solid ${selectedMessage?.id === message.id ? '#667eea' : '#f1f5f9'}`,
                        background: selectedMessage?.id === message.id ? 'rgba(102, 126, 234, 0.1)' : (!message.read ? 'rgba(102, 126, 234, 0.05)' : 'transparent'),
                        cursor: 'pointer', transition: 'all 0.3s ease'
                      }}>
                        <div style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                              width: '40px', height: '40px',
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: 'white', fontWeight: '600', fontSize: '0.875rem'
                            }}>{message.from[0].toUpperCase()}</div>
                            <div>
                              <div style={{ fontSize: '0.925rem', fontWeight: message.read ? '500' : '700', color: '#1f2937' }}>{message.from}</div>
                              <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>{message.time}</div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ width: '8px', height: '8px', background: getPriorityColor(message.priority), borderRadius: '50%' }}></div>
                            {!message.read && <div style={{ width: '8px', height: '8px', background: '#667eea', borderRadius: '50%' }}></div>}
                          </div>
                        </div>
                        
                        <div style={{
                          fontSize: '1rem', fontWeight: message.read ? '500' : '600',
                          color: '#1f2937', marginBottom: '0.5rem'
                        }}>{message.subject}</div>
                        
                        <div style={{
                          fontSize: '0.875rem', color: '#6b7280', lineHeight: '1.5',
                          overflow: 'hidden', textOverflow: 'ellipsis',
                          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical'
                        }}>{message.message}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message Detail */}
                {selectedMessage && (
                  <div className="slide-in-right hover-lift" style={{
                    background: 'white', borderRadius: '16px', padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9'
                  }}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                      marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #f1f5f9'
                    }}>
                      <div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: '0 0 0.5rem 0' }}>{selectedMessage.subject}</h3>
                        <div style={{ fontSize: '0.925rem', color: '#6b7280', marginBottom: '0.5rem' }}>From: <strong>{selectedMessage.from}</strong></div>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{selectedMessage.time}</div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <span style={{
                          background: getPriorityColor(selectedMessage.priority) + '20',
                          color: getPriorityColor(selectedMessage.priority),
                          padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.825rem',
                          fontWeight: '600', textTransform: 'capitalize'
                        }}>{selectedMessage.priority} Priority</span>
                        <button onClick={() => setSelectedMessage(null)} style={{
                          background: 'transparent', border: '1px solid #e5e7eb', borderRadius: '6px',
                          padding: '0.5rem', cursor: 'pointer', color: '#6b7280'
                        }}>✕</button>
                      </div>
                    </div>

                    <div style={{ fontSize: '1rem', color: '#1f2937', lineHeight: '1.6', marginBottom: '2rem' }}>{selectedMessage.message}</div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button className="hover-lift" style={{
                        flex: 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none', color: 'white', padding: '0.875rem 1rem', borderRadius: '8px',
                        fontWeight: '600', cursor: 'pointer', fontSize: '0.925rem', fontFamily: 'inherit'
                      }}>Reply</button>
                      <button className="hover-lift" style={{
                        background: 'transparent', border: '2px solid #e5e7eb', borderRadius: '8px',
                        padding: '0.875rem 1rem', cursor: 'pointer', fontSize: '0.925rem',
                        fontWeight: '500', color: '#6b7280'
                      }}>Archive</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SETTINGS TAB - NOW WITH FULL DATA */}
          {activeTab === 'settings' && (
            <div className="fade-in-up">
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>⚙️ System Settings</h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                {/* General Settings */}
                <div className="hover-lift" style={{
                  background: 'white', borderRadius: '16px', padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9'
                }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>⚙️ General Settings</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {[
                      { label: 'Site Name', value: 'Eventify Admin', type: 'text' },
                      { label: 'Admin Email', value: 'admin@eventify.com', type: 'email' },
                      { label: 'Time Zone', value: 'Asia/Kolkata', type: 'select' },
                      { label: 'Language', value: 'English (IN)', type: 'select' }
                    ].map((setting, index) => (
                      <div key={index}>
                        <label style={{
                          fontSize: '0.925rem', fontWeight: '600', color: '#1f2937',
                          marginBottom: '0.5rem', display: 'block'
                        }}>{setting.label}</label>
                        {setting.type === 'select' ? (
                          <select className="hover-glow" style={{
                            width: '100%', background: '#f9fafb', border: '2px solid #e5e7eb',
                            borderRadius: '8px', padding: '0.75rem', color: '#1f2937',
                            outline: 'none', fontWeight: '500'
                          }}>
                            <option>{setting.value}</option>
                          </select>
                        ) : (
                          <input type={setting.type} defaultValue={setting.value} className="hover-glow" style={{
                            width: '100%', background: '#f9fafb', border: '2px solid #e5e7eb',
                            borderRadius: '8px', padding: '0.75rem', color: '#1f2937',
                            outline: 'none', fontWeight: '500', fontFamily: 'inherit'
                          }} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security Settings */}
                <div className="hover-lift" style={{
                  background: 'white', borderRadius: '16px', padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9'
                }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>🔐 Security Settings</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {[
                      { label: 'Two-Factor Authentication', enabled: true },
                      { label: 'Email Notifications', enabled: true },
                      { label: 'SMS Alerts', enabled: false },
                      { label: 'Login Alerts', enabled: true }
                    ].map((setting, index) => (
                      <div key={index} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '1rem', background: '#f8fafc', borderRadius: '8px'
                      }}>
                        <span style={{ fontSize: '0.925rem', fontWeight: '600', color: '#1f2937' }}>{setting.label}</span>
                        <div className="hover-lift" style={{
                          width: '50px', height: '25px',
                          background: setting.enabled ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : '#e5e7eb',
                          borderRadius: '15px', position: 'relative', cursor: 'pointer', transition: 'all 0.3s ease'
                        }}>
                          <div style={{
                            width: '21px', height: '21px', background: 'white', borderRadius: '50%',
                            position: 'absolute', top: '2px',
                            left: setting.enabled ? '27px' : '2px', transition: 'all 0.3s ease',
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                          }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                /* System Information */
                <div className="hover-lift" style={{
                  background: 'white', borderRadius: '16px', padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9'
                }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>📊 System Information</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                      { label: 'Version', value: '2.1.0' },
                      { label: 'Last Updated', value: 'October 16, 2024' },
                      { label: 'Database Status', value: 'Connected', color: '#10b981' },
                      { label: 'Server Status', value: 'Online', color: '#10b981' },
                      { label: 'Storage Used', value: '2.4 GB / 10 GB' },
                      { label: 'Active Sessions', value: '142' }
                    ].map((info, index) => (
                      <div key={index} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '0.75rem 0', borderBottom: index < 5 ? '1px solid #f1f5f9' : 'none'
                      }}>
                        <span style={{ fontSize: '0.925rem', color: '#6b7280', fontWeight: '500' }}>{info.label}</span>
                        <span style={{ fontSize: '0.925rem', fontWeight: '600', color: info.color || '#1f2937' }}>{info.value}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                    <button className="hover-lift" style={{
                      flex: 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none', color: 'white', padding: '0.875rem 1rem', borderRadius: '8px',
                      fontWeight: '600', cursor: 'pointer', fontSize: '0.925rem', fontFamily: 'inherit'
                    }}>Backup Data</button>
                    <button className="hover-lift" style={{
                      flex: 1, background: 'transparent', border: '2px solid #e5e7eb', borderRadius: '8px',
                      padding: '0.875rem 1rem', cursor: 'pointer', fontSize: '0.925rem',
                      fontWeight: '500', color: '#6b7280'
                    }}>Clear Cache</button>
                  </div>
                </div>

                {/* Database Management */}
                <div className="hover-lift" style={{
                  background: 'white', borderRadius: '16px', padding: '2rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9'
                }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>💾 Database Management</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{
                      padding: '1.5rem', background: 'rgba(102, 126, 234, 0.1)', borderRadius: '12px',
                      border: '1px solid rgba(102, 126, 234, 0.3)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <span style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>Database Size</span>
                        <span style={{ fontSize: '1rem', fontWeight: '600', color: '#667eea' }}>2.4 GB</span>
                      </div>
                      <div style={{
                        width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden'
                      }}>
                        <div style={{
                          width: '24%', height: '100%',
                          background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)', borderRadius: '4px'
                        }}></div>
                      </div>
                      <div style={{ fontSize: '0.825rem', color: '#6b7280', marginTop: '0.5rem' }}>24% of 10 GB used</div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <button className="hover-lift" style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', border: 'none',
                        color: 'white', padding: '0.875rem 1rem', borderRadius: '8px', fontWeight: '600',
                        cursor: 'pointer', fontSize: '0.925rem', fontFamily: 'inherit'
                      }}>📦 Create Backup</button>
                      <button className="hover-lift" style={{
                        background: 'transparent', border: '2px solid #f59e0b', borderRadius: '8px',
                        padding: '0.875rem 1rem', cursor: 'pointer', fontSize: '0.925rem',
                        fontWeight: '500', color: '#f59e0b'
                      }}>🗂️ Export Data</button>
                      <button className="hover-lift" style={{
                        background: 'transparent', border: '2px solid #ef4444', borderRadius: '8px',
                        padding: '0.875rem 1rem', cursor: 'pointer', fontSize: '0.925rem',
                        fontWeight: '500', color: '#ef4444'
                      }}>🗑️ Clear Cache</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Save Settings Button */}
              <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                <button className="hover-lift pulse-animation" style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', border: 'none',
                  color: 'white', padding: '1.25rem 4rem', borderRadius: '12px', fontWeight: '700',
                  cursor: 'pointer', fontSize: '1.125rem', fontFamily: 'inherit',
                  boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)', textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  💾 Save All Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

