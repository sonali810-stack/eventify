// src/pages/manager/ManagerDashboard.js (COMPLETE VERSION - All Sections with Dummy Data & Functionality)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showCreateOfferModal, setShowCreateOfferModal] = useState(false);
  const [showCreateEventModal, setShowCreateEventModal] = useState(false);
  const [showBookingDetailsModal, setShowBookingDetailsModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showEditOfferModal, setShowEditOfferModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [showEditEventModal, setShowEditEventModal] = useState(false);
  const [showEventDetailsModal, setShowEventDetailsModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Manager specific stats - UPDATED WITH REAL DATA
  const [managerStats] = useState({
    totalProperties: 3,
    activeBookings: 12,
    todaysBookings: 4,
    monthlyBookings: 28,
    pendingEventNotifications: 2,
    totalRevenue: 145000,
    avgOccupancy: 78
  });

  // Sample data for analytics
  const analyticsData = {
    propertyPerformance: [
      { name: 'Grand Ballroom', bookings: 15, revenue: 85000, occupancy: 85 },
      { name: 'Rooftop Garden', bookings: 8, revenue: 40000, occupancy: 70 },
      { name: 'Conference Hall', bookings: 5, revenue: 20000, occupancy: 65 }
    ],
    monthlyBookings: [
      { month: 'Jan', bookings: 12, revenue: 65000 },
      { month: 'Feb', bookings: 18, revenue: 95000 },
      { month: 'Mar', bookings: 22, revenue: 125000 },
      { month: 'Apr', bookings: 28, revenue: 145000 }
    ],
    customerSatisfaction: {
      rating: 4.6,
      totalReviews: 89,
      breakdown: {
        5: 45, 4: 28, 3: 12, 2: 3, 1: 1
      }
    }
  };

  // DUMMY DATA FOR TODAY'S BOOKINGS
  const [todaysBookings] = useState([
    {
      id: 'BK001',
      propertyName: 'Grand Ballroom',
      eventName: 'Corporate Annual Meet',
      clientName: 'TechCorp Solutions',
      clientPhone: '+91-9876543210',
      timeSlot: '10:00 AM - 6:00 PM',
      guests: 200,
      status: 'confirmed',
      amount: 65000,
      eventType: 'Corporate'
    },
    {
      id: 'BK002',
      propertyName: 'Rooftop Garden',
      eventName: 'Wedding Reception',
      clientName: 'Rahul & Priya',
      clientPhone: '+91-9876543211',
      timeSlot: '7:00 PM - 11:00 PM',
      guests: 150,
      status: 'confirmed',
      amount: 45000,
      eventType: 'Wedding'
    },
    {
      id: 'BK003',
      propertyName: 'Conference Hall',
      eventName: 'Product Launch',
      clientName: 'StartupXYZ',
      clientPhone: '+91-9876543212',
      timeSlot: '2:00 PM - 8:00 PM',
      guests: 80,
      status: 'pending',
      amount: 25000,
      eventType: 'Corporate'
    },
    {
      id: 'BK004',
      propertyName: 'Grand Ballroom',
      eventName: 'Birthday Celebration',
      clientName: 'Amit Kumar',
      clientPhone: '+91-9876543213',
      timeSlot: '6:00 PM - 10:00 PM',
      guests: 100,
      status: 'confirmed',
      amount: 35000,
      eventType: 'Birthday'
    }
  ]);

  // DUMMY DATA FOR OFFERS
  const [offers, setOffers] = useState([
    {
      id: 1,
      title: 'Weekend Special - 20% Off',
      discount: '20%',
      validFrom: '2024-10-01',
      validTill: '2024-12-31',
      applicableProperties: ['Grand Ballroom', 'Rooftop Garden'],
      description: 'Special discount for weekend bookings',
      status: 'Active',
      createdDate: '2024-09-25'
    },
    {
      id: 2,
      title: 'Corporate Package Deal',
      discount: '15%',
      validFrom: '2024-11-01',
      validTill: '2024-11-30',
      applicableProperties: ['Conference Hall'],
      description: 'Special rates for corporate events and meetings',
      status: 'Active',
      createdDate: '2024-10-10'
    },
    {
      id: 3,
      title: 'Wedding Season Offer',
      discount: '25%',
      validFrom: '2024-12-01',
      validTill: '2025-02-28',
      applicableProperties: ['Grand Ballroom', 'Rooftop Garden'],
      description: 'Exclusive wedding season discounts',
      status: 'Scheduled',
      createdDate: '2024-10-15'
    }
  ]);

  // DUMMY DATA FOR EVENTS
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Diwali Celebration 2024',
      date: '2024-11-12',
      time: '7:00 PM',
      venue: 'Grand Ballroom',
      expectedGuests: 250,
      eventType: 'Festival',
      description: 'Grand Diwali celebration with cultural programs and dinner',
      ticketPrice: 800,
      organizer: 'Manager',
      status: 'Upcoming',
      registrations: 185
    },
    {
      id: 2,
      title: 'New Year Gala Night',
      date: '2024-12-31',
      time: '9:00 PM',
      venue: 'Rooftop Garden',
      expectedGuests: 180,
      eventType: 'Party',
      description: 'Welcome 2025 with music, dance, and celebration',
      ticketPrice: 1200,
      organizer: 'Manager',
      status: 'Planning',
      registrations: 92
    },
    {
      id: 3,
      title: 'Business Networking Meet',
      date: '2024-11-25',
      time: '6:00 PM',
      venue: 'Conference Hall',
      expectedGuests: 60,
      eventType: 'Professional',
      description: 'Monthly networking event for business professionals',
      ticketPrice: 500,
      organizer: 'Manager',
      status: 'Upcoming',
      registrations: 48
    }
  ]);

  // DUMMY DATA FOR ASSIGNED PROPERTIES
  const [properties] = useState([
    {
      id: 1,
      name: 'Grand Ballroom',
      owner: 'Premium Properties Ltd',
      location: 'Mumbai, Maharashtra',
      capacity: 300,
      pricePerDay: 65000,
      amenities: ['AC', 'Parking', 'Catering', 'Sound System', 'Stage', 'Lighting'],
      images: ['https://via.placeholder.com/400x300?text=Grand+Ballroom'],
      description: 'Luxurious ballroom perfect for weddings and corporate events',
      type: 'Banquet Hall',
      availability: 'Available',
      assignedDate: '2024-01-15',
      monthlyBookings: 15,
      avgRating: 4.8
    },
    {
      id: 2,
      name: 'Rooftop Garden',
      owner: 'Elite Venues Pvt Ltd',
      location: 'Delhi, NCR',
      capacity: 200,
      pricePerDay: 45000,
      amenities: ['Garden View', 'Outdoor Setup', 'Parking', 'Bar Counter'],
      images: ['https://via.placeholder.com/400x300?text=Rooftop+Garden'],
      description: 'Beautiful rooftop venue with garden setting for intimate celebrations',
      type: 'Outdoor',
      availability: 'Available',
      assignedDate: '2024-02-20',
      monthlyBookings: 8,
      avgRating: 4.6
    },
    {
      id: 3,
      name: 'Conference Hall',
      owner: 'Business Center Ltd',
      location: 'Bangalore, Karnataka',
      capacity: 100,
      pricePerDay: 25000,
      amenities: ['Projector', 'WiFi', 'AC', 'Whiteboard', 'Conference Setup'],
      images: ['https://via.placeholder.com/400x300?text=Conference+Hall'],
      description: 'Professional conference hall equipped with modern facilities',
      type: 'Conference',
      availability: 'Available',
      assignedDate: '2024-03-10',
      monthlyBookings: 5,
      avgRating: 4.4
    }
  ]);

  // EVENT MANAGEMENT DUMMY DATA WITH APPROVE/REJECT FUNCTIONALITY
  const [eventNotifications, setEventNotifications] = useState([
    {
      id: 1,
      type: 'booking_request',
      title: 'New Booking Request',
      message: 'Wedding booking request for Grand Ballroom on Dec 15, 2024',
      timestamp: '2 hours ago',
      priority: 'high',
      propertyName: 'Grand Ballroom',
      status: 'pending',
      clientName: 'Rajesh & Meera',
      clientEmail: 'rajesh@example.com',
      clientPhone: '+91-9876543214',
      eventDate: 'Dec 15, 2024',
      eventTime: '6:00 PM - 11:00 PM',
      guests: 300,
      amount: 85000
    },
    {
      id: 2,
      type: 'booking_request',
      title: 'Corporate Event Request',
      message: 'Corporate event request for Conference Hall on Nov 20, 2024',
      timestamp: '5 hours ago',
      priority: 'medium',
      propertyName: 'Conference Hall',
      status: 'pending',
      clientName: 'TechStart Solutions',
      clientEmail: 'contact@techstart.com',
      clientPhone: '+91-9876543215',
      eventDate: 'Nov 20, 2024',
      eventTime: '9:00 AM - 6:00 PM',
      guests: 80,
      amount: 35000
    }
  ]);

  // Form states
  const [offerData, setOfferData] = useState({
    title: '', discount: '', validFrom: '', validTill: '',
    applicableProperties: [], description: ''
  });

  const [eventData, setEventData] = useState({
    title: '', date: '', time: '', venue: '', expectedGuests: '',
    eventType: '', description: '', ticketPrice: '', organizer: 'Manager'
  });

  // Check authentication
  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(true);
      setIsLoading(false);
    };

    checkAuth();

    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleLogout = () => {
    navigate('/manager/login');
  };

  // APPROVE/REJECT HANDLERS FOR EVENT MANAGEMENT
  const handleApproveRequest = (requestId) => {
    setEventNotifications(prev =>
      prev.map(notification =>
        notification.id === requestId
          ? { ...notification, status: 'approved' }
          : notification
      )
    );
    alert('Booking request approved! Client will be notified.');
  };

  const handleRejectRequest = (requestId) => {
    setEventNotifications(prev =>
      prev.map(notification =>
        notification.id === requestId
          ? { ...notification, status: 'rejected' }
          : notification
      )
    );
    alert('Booking request rejected. Client will be notified.');
  };

  // Booking handlers
  const handleViewBookingDetails = (booking) => {
    setSelectedBooking(booking);
    setShowBookingDetailsModal(true);
  };

  // Offer form handlers
  const handleOfferSubmit = (e) => {
    e.preventDefault();
    const newOffer = {
      id: Date.now(),
      ...offerData,
      status: 'Active',
      createdDate: new Date().toISOString().split('T')[0]
    };
    setOffers([...offers, newOffer]);
    setShowCreateOfferModal(false);
    setOfferData({
      title: '', discount: '', validFrom: '', validTill: '',
      applicableProperties: [], description: ''
    });
    alert('Offer created successfully!');
  };

  const handleEditOffer = (offer) => {
    setSelectedOffer(offer);
    setOfferData({
      title: offer.title,
      discount: offer.discount,
      validFrom: offer.validFrom,
      validTill: offer.validTill,
      applicableProperties: offer.applicableProperties,
      description: offer.description
    });
    setShowEditOfferModal(true);
  };

  const handleUpdateOffer = (e) => {
    e.preventDefault();
    setOffers(offers.map(offer =>
      offer.id === selectedOffer.id
        ? { ...offer, ...offerData }
        : offer
    ));
    setShowEditOfferModal(false);
    setSelectedOffer(null);
    setOfferData({
      title: '', discount: '', validFrom: '', validTill: '',
      applicableProperties: [], description: ''
    });
    alert('Offer updated successfully!');
  };

  const handleDeactivateOffer = (offerId) => {
    if (window.confirm('Are you sure you want to deactivate this offer?')) {
      setOffers(offers.map(offer =>
        offer.id === offerId
          ? { ...offer, status: 'Inactive' }
          : offer
      ));
      alert('Offer deactivated successfully!');
    }
  };

  // Event form handlers
  const handleEventSubmit = (e) => {
    e.preventDefault();
    const newEvent = {
      id: Date.now(),
      ...eventData,
      expectedGuests: parseInt(eventData.expectedGuests),
      ticketPrice: parseInt(eventData.ticketPrice),
      status: 'Planning',
      registrations: 0
    };
    setEvents([...events, newEvent]);
    setShowCreateEventModal(false);
    setEventData({
      title: '', date: '', time: '', venue: '', expectedGuests: '',
      eventType: '', description: '', ticketPrice: '', organizer: 'Manager'
    });
    alert('Event created successfully!');
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setEventData({
      title: event.title,
      date: event.date,
      time: event.time,
      venue: event.venue,
      expectedGuests: event.expectedGuests.toString(),
      eventType: event.eventType,
      description: event.description,
      ticketPrice: event.ticketPrice.toString(),
      organizer: event.organizer
    });
    setShowEditEventModal(true);
  };

  const handleUpdateEvent = (e) => {
    e.preventDefault();
    setEvents(events.map(event =>
      event.id === selectedEvent.id
        ? {
          ...event,
          ...eventData,
          expectedGuests: parseInt(eventData.expectedGuests),
          ticketPrice: parseInt(eventData.ticketPrice)
        }
        : event
    ));
    setShowEditEventModal(false);
    setSelectedEvent(null);
    setEventData({
      title: '', date: '', time: '', venue: '', expectedGuests: '',
      eventType: '', description: '', ticketPrice: '', organizer: 'Manager'
    });
    alert('Event updated successfully!');
  };

  const handleViewEventDetails = (event) => {
    setSelectedEvent(event);
    setShowEventDetailsModal(true);
  };

  // Property handlers
  const handleManageBookings = (property) => {
    alert(`Managing bookings for ${property.name}\n\nThis feature will show all bookings for this property.`);
    // You can navigate to a bookings page or show a modal with bookings
    // setActiveTab('bookings'); // Example: switch to bookings tab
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

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': case 'confirmed': case 'active': case 'available': case 'approved': return '#10B981';
      case 'pending': case 'planning': case 'scheduled': case 'upcoming': return '#F59E0B';
      case 'cancelled': case 'rejected': case 'unavailable': return '#EF4444';
      default: return '#6B7280';
    }
  };

  // Modal Component
  const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
    if (!isOpen) return null;

    const sizeStyles = {
      sm: { maxWidth: '500px' },
      md: { maxWidth: '700px' },
      lg: { maxWidth: '900px' },
      xl: { maxWidth: '1200px' }
    };

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '2rem'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          width: '100%',
          ...sizeStyles[size],
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{
            padding: '2rem 2rem 1rem',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            backgroundColor: 'white',
            zIndex: 1001
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#1f2937',
              margin: 0
            }}>{title}</h2>
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#6b7280',
                padding: '0.5rem',
                borderRadius: '8px'
              }}
            >
              ✕
            </button>
          </div>
          <div style={{ padding: '2rem' }}>
            {children}
          </div>
        </div>
      </div>
    );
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
            }}>Loading Manager Dashboard</h2>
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

      {/* Enhanced Sidebar - REMOVED NUMBERS */}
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
              <span style={{ fontSize: '1.8rem', filter: 'brightness(0) invert(1)' }}>👨‍💼</span>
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
              }}>Manager Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu - REMOVED NUMBERS FROM BADGES */}
        <div style={{ flex: 1, padding: '1rem 0', overflow: 'auto' }}>
          {[
            { id: 'overview', icon: '📊', name: 'Dashboard', badge: null },
            { id: 'analytics', icon: '📈', name: 'Analytics', badge: null },
            { id: 'bookings', icon: '📅', name: "Today's Bookings", badge: null },
            { id: 'offers', icon: '🎯', name: 'Offers', badge: null },
            { id: 'events', icon: '🎉', name: 'Events', badge: null },
            { id: 'properties', icon: '🏢', name: 'Properties', badge: null },
            { id: 'event-management', icon: '🎪', name: 'Event Management', badge: eventNotifications.filter(n => n.status === 'pending').length }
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
              {/* ONLY SHOW BADGE FOR EVENT MANAGEMENT PENDING NOTIFICATIONS */}
              {item.id === 'event-management' && item.badge > 0 && (
                <span className="notification-badge" style={{
                  background: activeTab === item.id ? 'rgba(255, 255, 255, 0.2)' : 'rgba(239, 68, 68, 0.1)',
                  color: activeTab === item.id ? 'white' : '#ef4444',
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
              👨‍💼
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.925rem' }}>
                Property Manager
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                manager@eventify.com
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
        {/* Top Header - REMOVED QUICK ACTION BUTTON */}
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
              Welcome, Manager! 👋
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
                placeholder="Search bookings, properties..."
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
              {eventNotifications.filter(n => n.status === 'pending').length > 0 && (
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
                }}>{eventNotifications.filter(n => n.status === 'pending').length}</div>
              )}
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
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="fade-in-up">
              {/* Stats Cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {[
                  { title: 'Total Properties', value: managerStats.totalProperties, icon: '🏢', color: '#8b5cf6', bgColor: 'rgba(139, 92, 246, 0.1)', change: '+2', changeType: 'positive' },
                  { title: 'Active Bookings', value: managerStats.activeBookings, icon: '📅', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.1)', change: '+5', changeType: 'positive' },
                  { title: "Today's Bookings", value: managerStats.todaysBookings, icon: '📊', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.1)', change: '+1', changeType: 'positive' },
                  { title: 'Monthly Bookings', value: managerStats.monthlyBookings, icon: '📈', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.1)', change: '+12', changeType: 'positive' },
                  { title: 'Event Notifications', value: eventNotifications.filter(n => n.status === 'pending').length, icon: '🎪', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.1)', change: '0', changeType: 'neutral', clickable: true, onClick: () => setActiveTab('event-management') }
                ].map((stat, index) => (
                  <div key={index} className="border-animation">
                    <div
                      className={`hover-lift shimmer-effect ${stat.clickable ? 'cursor-pointer' : ''}`}
                      style={{
                        padding: '2rem',
                        position: 'relative',
                        overflow: 'hidden',
                        cursor: stat.clickable ? 'pointer' : 'default'
                      }}
                      onClick={stat.onClick}
                    >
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
                          background: stat.changeType === 'positive' ? 'rgba(16, 185, 129, 0.1)' : stat.changeType === 'negative' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(107, 114, 128, 0.1)',
                          color: stat.changeType === 'positive' ? '#10b981' : stat.changeType === 'negative' ? '#ef4444' : '#6b7280',
                          padding: '0.5rem 1rem',
                          borderRadius: '20px',
                          fontSize: '0.875rem',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}>
                          <span>{stat.changeType === 'positive' ? '↗' : stat.changeType === 'negative' ? '↘' : '→'}</span>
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
                        fontWeight: '600'
                      }}>{stat.title}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                padding: '2rem',
                border: '1px solid #f1f5f9'
              }}>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  marginBottom: '2rem',
                  color: '#1f2937'
                }}>Quick Actions</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1.5rem'
                }}>
                  {[
                    { icon: '📅', title: 'View Bookings', gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', onClick: () => setActiveTab('bookings') },
                    { icon: '📈', title: 'View Analytics', gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', onClick: () => setActiveTab('analytics') },
                    { icon: '🎯', title: 'Manage Offers', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', onClick: () => setActiveTab('offers') },
                    { icon: '🎉', title: 'Organize Events', gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', onClick: () => setActiveTab('events') },
                    { icon: '🎪', title: 'Event Management', gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', onClick: () => setActiveTab('event-management') }
                  ].map((action, index) => (
                    <div
                      key={index}
                      className="hover-lift card-gradient"
                      onClick={action.onClick}
                      style={{
                        padding: '2rem',
                        background: action.gradient,
                        borderRadius: '16px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        color: 'white',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{action.icon}</div>
                      <p style={{ fontWeight: '600', margin: '0', fontSize: '1rem' }}>{action.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ANALYTICS TAB */}
          {activeTab === 'analytics' && (
            <div className="fade-in-up">
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '2rem'
              }}>📈 Manager Analytics</h2>

              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '3rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📊</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '1rem'
                }}>Analytics Coming Soon</h3>
                <p style={{
                  color: '#6b7280',
                  fontSize: '1rem',
                  maxWidth: '500px',
                  margin: '0 auto'
                }}>
                  Detailed analytics and reporting features will be available soon.
                  Check back later for insights on performance, revenue, and customer satisfaction.
                </p>
              </div>
            </div>
          )}

          {/* TODAY'S BOOKINGS TAB - WITH DUMMY DATA */}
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
                }}>📅 Today's Bookings</h2>
                <div style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: '#10b981',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '20px',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}>
                  {todaysBookings.length} bookings today
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
                gap: '2rem'
              }}>
                {todaysBookings.map((booking, index) => (
                  <div key={booking.id} className="hover-lift card-gradient" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f1f5f9'
                  }}>
                    {/* Header */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '1.5rem'
                    }}>
                      <div>
                        <h3 style={{
                          fontSize: '1.25rem',
                          fontWeight: '700',
                          color: '#1f2937',
                          margin: '0 0 0.5rem 0'
                        }}>{booking.eventName}</h3>
                        <p style={{
                          fontSize: '0.925rem',
                          color: '#667eea',
                          margin: '0',
                          fontWeight: '600'
                        }}>#{booking.id}</p>
                      </div>
                      <span style={{
                        background: getStatusColor(booking.status) + '20',
                        color: getStatusColor(booking.status),
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.825rem',
                        fontWeight: '600',
                        textTransform: 'capitalize'
                      }}>{booking.status}</span>
                    </div>

                    {/* Booking Details */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '1rem',
                      marginBottom: '1.5rem',
                      fontSize: '0.925rem'
                    }}>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Property</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>🏢 {booking.propertyName}</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Event Type</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>🎉 {booking.eventType}</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Time Slot</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>🕐 {booking.timeSlot}</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Guests</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>👥 {booking.guests}</div>
                      </div>
                    </div>

                    {/* Client Info */}
                    <div style={{
                      padding: '1rem',
                      background: '#f8fafc',
                      borderRadius: '8px',
                      marginBottom: '1.5rem'
                    }}>
                      <h4 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#1f2937',
                        marginBottom: '0.5rem'
                      }}>👤 {booking.clientName}</h4>
                      <div style={{
                        fontSize: '0.875rem',
                        color: '#6b7280'
                      }}>📞 {booking.clientPhone}</div>
                    </div>

                    {/* Amount */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Booking Amount</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#10b981' }}>
                          {formatCurrency(booking.amount)}
                        </div>
                      </div>
                      <button
                        onClick={() => handleViewBookingDetails(booking)}
                        className="hover-lift"
                        style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          border: 'none',
                          color: 'white',
                          borderRadius: '8px',
                          padding: '0.75rem 1.5rem',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          fontWeight: '600'
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OFFERS TAB - WITH DUMMY DATA AND CREATE OPTION */}
          {activeTab === 'offers' && (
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
                }}>🎯 Offers & Promotions</h2>
                <button
                  className="hover-lift"
                  onClick={() => setShowCreateOfferModal(true)}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '0.925rem',
                    fontFamily: 'inherit'
                  }}
                >
                  + Create New Offer
                </button>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '2rem'
              }}>
                {offers.map((offer, index) => (
                  <div key={offer.id} className="hover-lift card-gradient" style={{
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
                      }}>{offer.title}</h3>
                      <span style={{
                        background: getStatusColor(offer.status) + '20',
                        color: getStatusColor(offer.status),
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.825rem',
                        fontWeight: '600'
                      }}>{offer.status}</span>
                    </div>

                    <div style={{
                      fontSize: '2rem',
                      fontWeight: '800',
                      color: '#f59e0b',
                      marginBottom: '1rem'
                    }}>{offer.discount} OFF</div>

                    <p style={{
                      color: '#6b7280',
                      fontSize: '0.925rem',
                      marginBottom: '1rem'
                    }}>{offer.description}</p>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '1rem',
                      marginBottom: '1.5rem',
                      fontSize: '0.875rem'
                    }}>
                      <div>
                        <div style={{ color: '#6b7280' }}>Valid From</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>{new Date(offer.validFrom).toLocaleDateString('en-IN')}</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280' }}>Valid Till</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>{new Date(offer.validTill).toLocaleDateString('en-IN')}</div>
                      </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Applicable Properties</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {offer.applicableProperties.map((property, i) => (
                          <span key={i} style={{
                            background: '#667eea20',
                            color: '#667eea',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '15px',
                            fontSize: '0.825rem',
                            fontWeight: '500'
                          }}>{property}</span>
                        ))}
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      gap: '1rem'
                    }}>
                      <button
                        onClick={() => handleEditOffer(offer)}
                        className="hover-lift"
                        style={{
                          flex: 1,
                          background: 'transparent',
                          border: '2px solid #e5e7eb',
                          borderRadius: '8px',
                          padding: '0.75rem',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          fontWeight: '500',
                          color: '#6b7280'
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeactivateOffer(offer.id)}
                        className="hover-lift"
                        style={{
                          flex: 1,
                          background: offer.status === 'Inactive'
                            ? 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)'
                            : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                          border: 'none',
                          color: 'white',
                          borderRadius: '8px',
                          padding: '0.75rem',
                          cursor: offer.status === 'Inactive' ? 'not-allowed' : 'pointer',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          opacity: offer.status === 'Inactive' ? 0.6 : 1
                        }}
                        disabled={offer.status === 'Inactive'}
                      >
                        {offer.status === 'Inactive' ? 'Inactive' : 'Deactivate'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EVENTS TAB - WITH DUMMY DATA AND CREATE OPTION */}
          {activeTab === 'events' && (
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
                }}>🎉 Events & Activities</h2>
                <button
                  className="hover-lift"
                  onClick={() => setShowCreateEventModal(true)}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '0.925rem',
                    fontFamily: 'inherit'
                  }}
                >
                  + Create Event
                </button>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem'
              }}>
                {events.map((event, index) => (
                  <div key={event.id} className="hover-lift card-gradient" style={{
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
                      }}>{event.title}</h3>
                      <span style={{
                        background: getStatusColor(event.status) + '20',
                        color: getStatusColor(event.status),
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.825rem',
                        fontWeight: '600'
                      }}>{event.status}</span>
                    </div>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '1rem',
                      marginBottom: '1rem',
                      fontSize: '0.925rem',
                      color: '#6b7280'
                    }}>
                      <div><strong style={{ color: '#1f2937' }}>📅 {new Date(event.date).toLocaleDateString('en-IN')}</strong></div>
                      <div><strong style={{ color: '#1f2937' }}>🕐 {event.time}</strong></div>
                      <div><strong style={{ color: '#1f2937' }}>📍 {event.venue}</strong></div>
                      <div><strong style={{ color: '#1f2937' }}>🎪 {event.eventType}</strong></div>
                    </div>

                    <p style={{
                      color: '#6b7280',
                      fontSize: '0.925rem',
                      marginBottom: '1.5rem'
                    }}>{event.description}</p>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1.5rem',
                      padding: '1rem',
                      background: '#f8fafc',
                      borderRadius: '8px'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Expected Guests</div>
                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>👥 {event.expectedGuests}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Ticket Price</div>
                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#10b981' }}>₹{event.ticketPrice}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Registrations</div>
                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#8b5cf6' }}>{event.registrations}</div>
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      gap: '1rem'
                    }}>
                      <button
                        onClick={() => handleEditEvent(event)}
                        className="hover-lift"
                        style={{
                          flex: 1,
                          background: 'transparent',
                          border: '2px solid #e5e7eb',
                          borderRadius: '8px',
                          padding: '0.75rem',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          fontWeight: '500',
                          color: '#6b7280'
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleViewEventDetails(event)}
                        className="hover-lift"
                        style={{
                          flex: 1,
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
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROPERTIES TAB - WITH DUMMY DATA */}
          {activeTab === 'properties' && (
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
                }}>🏢 My Assigned Properties</h2>
                <div style={{
                  background: 'rgba(245, 158, 11, 0.1)',
                  color: '#f59e0b',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  border: '1px solid #fbbf24'
                }}>
                  📋 Read Only Access
                </div>
              </div>

              <div className="hover-lift" style={{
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
                  You can view details but cannot edit property information.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem'
              }}>
                {properties.map((property, index) => (
                  <div key={property.id} className="hover-lift card-gradient" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f1f5f9'
                  }}>
                    {/* Property Image */}
                    <div style={{
                      width: '100%',
                      height: '200px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      marginBottom: '1.5rem'
                    }}>
                      <img
                        src={property.images[0]}
                        alt={property.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </div>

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
                      }}>{property.name}</h3>
                      <span style={{
                        background: getStatusColor(property.availability) + '20',
                        color: getStatusColor(property.availability),
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.825rem',
                        fontWeight: '600'
                      }}>{property.availability}</span>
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
                        <span style={{ color: '#1f2937', fontWeight: '500' }}>{property.location}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>🏢</span>
                        <span style={{ color: '#1f2937', fontWeight: '500' }}>{property.type}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>👥</span>
                        <span style={{ color: '#1f2937', fontWeight: '500' }}>{property.capacity} guests</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>💰</span>
                        <span style={{ color: '#10b981', fontWeight: '600' }}>{formatCurrency(property.pricePerDay)}/day</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>👤</span>
                        <span style={{ color: '#1f2937', fontWeight: '500' }}>{property.owner}</span>
                      </div>
                    </div>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr',
                      gap: '1rem',
                      marginBottom: '1.5rem',
                      padding: '1rem',
                      background: '#f8fafc',
                      borderRadius: '8px'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Monthly Bookings</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#3b82f6' }}>{property.monthlyBookings}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Average Rating</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#f59e0b' }}>⭐ {property.avgRating}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Assigned Date</div>
                        <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>{new Date(property.assignedDate).toLocaleDateString('en-IN')}</div>
                      </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Amenities</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {property.amenities.map((amenity, i) => (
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

                    <div style={{
                      display: 'flex',
                      gap: '1rem'
                    }}>
                      <button
                        onClick={() => handleManageBookings(property)}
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
                        Manage Bookings
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EVENT MANAGEMENT TAB - WITH APPROVE/REJECT FUNCTIONALITY */}
          {activeTab === 'event-management' && (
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
                }}>🎪 Event Management</h2>
                <div style={{
                  background: eventNotifications.filter(n => n.status === 'pending').length > 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                  color: eventNotifications.filter(n => n.status === 'pending').length > 0 ? '#ef4444' : '#10b981',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '20px',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}>
                  {eventNotifications.filter(n => n.status === 'pending').length} pending notifications
                </div>
              </div>

              {/* Event Notifications with Approve/Reject */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
                gap: '2rem'
              }}>
                {eventNotifications.map((notification, index) => (
                  <div key={notification.id} className="hover-lift card-gradient" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: `2px solid ${notification.status === 'pending' ? (notification.priority === 'high' ? '#ef444420' : '#f59e0b20') : (notification.status === 'approved' ? '#10b98120' : '#ef444420')}`
                  }}>
                    {/* Header */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '1.5rem'
                    }}>
                      <div>
                        <h3 style={{
                          fontSize: '1.25rem',
                          fontWeight: '700',
                          color: '#1f2937',
                          margin: '0 0 0.5rem 0'
                        }}>{notification.title}</h3>
                        <p style={{
                          fontSize: '0.925rem',
                          color: '#667eea',
                          margin: '0',
                          fontWeight: '600'
                        }}>{notification.propertyName}</p>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
                        <span style={{
                          background: getStatusColor(notification.status) + '20',
                          color: getStatusColor(notification.status),
                          padding: '0.5rem 1rem',
                          borderRadius: '20px',
                          fontSize: '0.825rem',
                          fontWeight: '600',
                          textTransform: 'capitalize'
                        }}>{notification.status}</span>
                        {notification.status === 'pending' && (
                          <span style={{
                            background: notification.priority === 'high' ? '#ef444420' : '#f59e0b20',
                            color: notification.priority === 'high' ? '#ef4444' : '#f59e0b',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '15px',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            textTransform: 'capitalize'
                          }}>{notification.priority} Priority</span>
                        )}
                      </div>
                    </div>

                    {/* Request Details */}
                    {notification.type === 'booking_request' && (
                      <div style={{
                        padding: '1rem',
                        background: '#f8fafc',
                        borderRadius: '8px',
                        marginBottom: '1.5rem'
                      }}>
                        <h4 style={{
                          fontSize: '1rem',
                          fontWeight: '600',
                          color: '#1f2937',
                          marginBottom: '1rem'
                        }}>📋 Booking Details</h4>
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '0.75rem',
                          fontSize: '0.875rem'
                        }}>
                          <div><strong>Client:</strong> {notification.clientName}</div>
                          <div><strong>Email:</strong> {notification.clientEmail}</div>
                          <div><strong>Phone:</strong> {notification.clientPhone}</div>
                          <div><strong>Amount:</strong> <span style={{ color: '#10b981', fontWeight: '600' }}>{formatCurrency(notification.amount)}</span></div>
                          <div><strong>Date:</strong> {notification.eventDate}</div>
                          <div><strong>Time:</strong> {notification.eventTime}</div>
                          <div><strong>Guests:</strong> {notification.guests} people</div>
                        </div>
                      </div>
                    )}

                    {/* Notification Message */}
                    <div style={{
                      padding: '1rem',
                      background: '#f8fafc',
                      borderRadius: '8px',
                      marginBottom: '1.5rem'
                    }}>
                      <p style={{
                        color: '#1f2937',
                        fontSize: '0.925rem',
                        margin: '0',
                        fontWeight: '500'
                      }}>{notification.message}</p>
                    </div>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1.5rem'
                    }}>
                      <div style={{
                        fontSize: '0.825rem',
                        color: '#6b7280'
                      }}>
                        🕐 {notification.timestamp}
                      </div>
                      <div style={{
                        fontSize: '0.825rem',
                        color: '#667eea',
                        fontWeight: '600'
                      }}>
                        {notification.type.replace('_', ' ').toUpperCase()}
                      </div>
                    </div>

                    {/* Action Buttons - APPROVE/REJECT FOR PENDING, STATUS FOR OTHERS */}
                    {notification.status === 'pending' ? (
                      <div style={{
                        display: 'flex',
                        gap: '1rem'
                      }}>
                        <button
                          className="hover-lift"
                          onClick={() => handleRejectRequest(notification.id)}
                          style={{
                            flex: 1,
                            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                            border: 'none',
                            color: 'white',
                            borderRadius: '8px',
                            padding: '0.875rem',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            fontFamily: 'inherit'
                          }}
                        >
                          ❌ Reject Request
                        </button>
                        <button
                          className="hover-lift"
                          onClick={() => handleApproveRequest(notification.id)}
                          style={{
                            flex: 1,
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            border: 'none',
                            color: 'white',
                            borderRadius: '8px',
                            padding: '0.875rem',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            fontFamily: 'inherit'
                          }}
                        >
                          ✅ Approve Request
                        </button>
                      </div>
                    ) : (
                      <div style={{
                        textAlign: 'center',
                        padding: '0.875rem',
                        background: getStatusColor(notification.status) + '10',
                        color: getStatusColor(notification.status),
                        borderRadius: '8px',
                        fontWeight: '600',
                        fontSize: '0.925rem'
                      }}>
                        {notification.status === 'approved' && '✅ Request Approved - Client Notified'}
                        {notification.status === 'rejected' && '❌ Request Rejected - Client Notified'}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Empty State if no notifications */}
              {eventNotifications.length === 0 && (
                <div className="hover-lift" style={{
                  textAlign: 'center',
                  padding: '4rem 2rem',
                  background: 'white',
                  borderRadius: '16px',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #f1f5f9'
                }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: '0.5' }}>🎪</div>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '1rem'
                  }}>No Event Notifications</h3>
                  <p style={{
                    fontSize: '1rem',
                    color: '#6b7280',
                    maxWidth: '400px',
                    margin: '0 auto'
                  }}>All event management notifications will appear here.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* CREATE OFFER MODAL */}
      <Modal
        isOpen={showCreateOfferModal}
        onClose={() => setShowCreateOfferModal(false)}
        title="🎯 Create New Offer"
        size="md"
      >
        <form onSubmit={handleOfferSubmit}>
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Offer Title *
            </label>
            <input
              type="text"
              value={offerData.title}
              onChange={(e) => setOfferData(prev => ({ ...prev, title: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="Weekend Special Offer"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Discount *
              </label>
              <input
                type="text"
                value={offerData.discount}
                onChange={(e) => setOfferData(prev => ({ ...prev, discount: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="20%"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Valid From *
              </label>
              <input
                type="date"
                value={offerData.validFrom}
                onChange={(e) => setOfferData(prev => ({ ...prev, validFrom: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Valid Till *
              </label>
              <input
                type="date"
                value={offerData.validTill}
                onChange={(e) => setOfferData(prev => ({ ...prev, validTill: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Applicable Properties
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {properties.map((property) => (
                <label key={property.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={offerData.applicableProperties.includes(property.name)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setOfferData(prev => ({
                          ...prev,
                          applicableProperties: [...prev.applicableProperties, property.name]
                        }));
                      } else {
                        setOfferData(prev => ({
                          ...prev,
                          applicableProperties: prev.applicableProperties.filter(p => p !== property.name)
                        }));
                      }
                    }}
                    style={{ width: '16px', height: '16px' }}
                  />
                  <span style={{ fontSize: '0.9rem', color: '#1f2937' }}>{property.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Description *
            </label>
            <textarea
              value={offerData.description}
              onChange={(e) => setOfferData(prev => ({ ...prev, description: e.target.value }))}
              required
              rows={3}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
              placeholder="Describe your offer..."
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setShowCreateOfferModal(false)}
              style={{
                background: 'transparent',
                border: '2px solid #e5e7eb',
                color: '#6b7280',
                padding: '0.875rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="hover-lift"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                color: 'white',
                padding: '0.875rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Create Offer
            </button>
          </div>
        </form>
      </Modal>

      {/* CREATE EVENT MODAL */}
      <Modal
        isOpen={showCreateEventModal}
        onClose={() => setShowCreateEventModal(false)}
        title="🎉 Create New Event"
        size="lg"
      >
        <form onSubmit={handleEventSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Event Title *
              </label>
              <input
                type="text"
                value={eventData.title}
                onChange={(e) => setEventData(prev => ({ ...prev, title: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="New Year Celebration"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Event Type *
              </label>
              <select
                value={eventData.eventType}
                onChange={(e) => setEventData(prev => ({ ...prev, eventType: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              >
                <option value="">Select Type</option>
                <option value="Festival">Festival</option>
                <option value="Party">Party</option>
                <option value="Professional">Professional</option>
                <option value="Workshop">Workshop</option>
                <option value="Concert">Concert</option>
                <option value="Corporate">Corporate</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Date *
              </label>
              <input
                type="date"
                value={eventData.date}
                onChange={(e) => setEventData(prev => ({ ...prev, date: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Time *
              </label>
              <input
                type="time"
                value={eventData.time}
                onChange={(e) => setEventData(prev => ({ ...prev, time: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Expected Guests *
              </label>
              <input
                type="number"
                value={eventData.expectedGuests}
                onChange={(e) => setEventData(prev => ({ ...prev, expectedGuests: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="100"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Venue *
              </label>
              <select
                value={eventData.venue}
                onChange={(e) => setEventData(prev => ({ ...prev, venue: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              >
                <option value="">Select Venue</option>
                {properties.map((property) => (
                  <option key={property.id} value={property.name}>
                    {property.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Ticket Price (₹) *
              </label>
              <input
                type="number"
                value={eventData.ticketPrice}
                onChange={(e) => setEventData(prev => ({ ...prev, ticketPrice: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="500"
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Event Description *
            </label>
            <textarea
              value={eventData.description}
              onChange={(e) => setEventData(prev => ({ ...prev, description: e.target.value }))}
              required
              rows={4}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
              placeholder="Describe your event..."
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setShowCreateEventModal(false)}
              style={{
                background: 'transparent',
                border: '2px solid #e5e7eb',
                color: '#6b7280',
                padding: '0.875rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="hover-lift"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                color: 'white',
                padding: '0.875rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Create Event
            </button>
          </div>
        </form>
      </Modal>

      {/* BOOKING DETAILS MODAL */}
      <Modal
        isOpen={showBookingDetailsModal}
        onClose={() => {
          setShowBookingDetailsModal(false);
          setSelectedBooking(null);
        }}
        title="📋 Booking Details"
        size="md"
      >
        {selectedBooking && (
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Booking ID
                </label>
                <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>
                  {selectedBooking.id}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Status
                </label>
                <span style={{
                  background: getStatusColor(selectedBooking.status) + '20',
                  color: getStatusColor(selectedBooking.status),
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.825rem',
                  fontWeight: '600',
                  display: 'inline-block'
                }}>
                  {selectedBooking.status.charAt(0).toUpperCase() + selectedBooking.status.slice(1)}
                </span>
              </div>
            </div>

            <div style={{
              background: '#f8fafc',
              padding: '1.5rem',
              borderRadius: '12px',
              marginBottom: '1.5rem'
            }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                Event Information
              </h4>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Event Name: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedBooking.eventName}</span>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Property: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedBooking.propertyName}</span>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Event Type: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedBooking.eventType}</span>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Time Slot: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedBooking.timeSlot}</span>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Expected Guests: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedBooking.guests}</span>
                </div>
              </div>
            </div>

            <div style={{
              background: '#f8fafc',
              padding: '1.5rem',
              borderRadius: '12px',
              marginBottom: '1.5rem'
            }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                Client Information
              </h4>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Name: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedBooking.clientName}</span>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Phone: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedBooking.clientPhone}</span>
                </div>
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '0.5rem' }}>
                Booking Amount
              </div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>
                {formatCurrency(selectedBooking.amount)}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* EDIT OFFER MODAL */}
      <Modal
        isOpen={showEditOfferModal}
        onClose={() => {
          setShowEditOfferModal(false);
          setSelectedOffer(null);
          setOfferData({
            title: '', discount: '', validFrom: '', validTill: '',
            applicableProperties: [], description: ''
          });
        }}
        title="✏️ Edit Offer"
        size="md"
      >
        <form onSubmit={handleUpdateOffer}>
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Offer Title *
            </label>
            <input
              type="text"
              value={offerData.title}
              onChange={(e) => setOfferData(prev => ({ ...prev, title: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="Weekend Special - 20% Off"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Discount *
            </label>
            <input
              type="text"
              value={offerData.discount}
              onChange={(e) => setOfferData(prev => ({ ...prev, discount: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="20%"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Valid From *
              </label>
              <input
                type="date"
                value={offerData.validFrom}
                onChange={(e) => setOfferData(prev => ({ ...prev, validFrom: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Valid Till *
              </label>
              <input
                type="date"
                value={offerData.validTill}
                onChange={(e) => setOfferData(prev => ({ ...prev, validTill: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Applicable Properties
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {properties.map((property) => (
                <label key={property.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={offerData.applicableProperties.includes(property.name)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setOfferData(prev => ({
                          ...prev,
                          applicableProperties: [...prev.applicableProperties, property.name]
                        }));
                      } else {
                        setOfferData(prev => ({
                          ...prev,
                          applicableProperties: prev.applicableProperties.filter(p => p !== property.name)
                        }));
                      }
                    }}
                    style={{ width: '16px', height: '16px' }}
                  />
                  <span style={{ fontSize: '0.9rem', color: '#1f2937' }}>{property.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Description *
            </label>
            <textarea
              value={offerData.description}
              onChange={(e) => setOfferData(prev => ({ ...prev, description: e.target.value }))}
              required
              rows={3}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
              placeholder="Describe your offer..."
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                setShowEditOfferModal(false);
                setSelectedOffer(null);
                setOfferData({
                  title: '', discount: '', validFrom: '', validTill: '',
                  applicableProperties: [], description: ''
                });
              }}
              style={{
                background: 'transparent',
                border: '2px solid #e5e7eb',
                color: '#6b7280',
                padding: '0.875rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="hover-lift"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                color: 'white',
                padding: '0.875rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Update Offer
            </button>
          </div>
        </form>
      </Modal>

      {/* EDIT EVENT MODAL */}
      <Modal
        isOpen={showEditEventModal}
        onClose={() => {
          setShowEditEventModal(false);
          setSelectedEvent(null);
          setEventData({
            title: '', date: '', time: '', venue: '', expectedGuests: '',
            eventType: '', description: '', ticketPrice: '', organizer: 'Manager'
          });
        }}
        title="✏️ Edit Event"
        size="lg"
      >
        <form onSubmit={handleUpdateEvent}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Event Title *
              </label>
              <input
                type="text"
                value={eventData.title}
                onChange={(e) => setEventData(prev => ({ ...prev, title: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="New Year Celebration"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Event Type *
              </label>
              <select
                value={eventData.eventType}
                onChange={(e) => setEventData(prev => ({ ...prev, eventType: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              >
                <option value="">Select type</option>
                <option value="Festival">Festival</option>
                <option value="Party">Party</option>
                <option value="Professional">Professional</option>
                <option value="Wedding">Wedding</option>
                <option value="Corporate">Corporate</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Event Date *
              </label>
              <input
                type="date"
                value={eventData.date}
                onChange={(e) => setEventData(prev => ({ ...prev, date: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Event Time *
              </label>
              <input
                type="time"
                value={eventData.time}
                onChange={(e) => setEventData(prev => ({ ...prev, time: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Venue *
            </label>
            <select
              value={eventData.venue}
              onChange={(e) => setEventData(prev => ({ ...prev, venue: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
            >
              <option value="">Select venue</option>
              {properties.map(property => (
                <option key={property.id} value={property.name}>{property.name}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Expected Guests *
              </label>
              <input
                type="number"
                value={eventData.expectedGuests}
                onChange={(e) => setEventData(prev => ({ ...prev, expectedGuests: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="200"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Ticket Price *
              </label>
              <input
                type="number"
                value={eventData.ticketPrice}
                onChange={(e) => setEventData(prev => ({ ...prev, ticketPrice: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="500"
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Description *
            </label>
            <textarea
              value={eventData.description}
              onChange={(e) => setEventData(prev => ({ ...prev, description: e.target.value }))}
              required
              rows={3}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
              placeholder="Describe your event..."
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                setShowEditEventModal(false);
                setSelectedEvent(null);
                setEventData({
                  title: '', date: '', time: '', venue: '', expectedGuests: '',
                  eventType: '', description: '', ticketPrice: '', organizer: 'Manager'
                });
              }}
              style={{
                background: 'transparent',
                border: '2px solid #e5e7eb',
                color: '#6b7280',
                padding: '0.875rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="hover-lift"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                color: 'white',
                padding: '0.875rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Update Event
            </button>
          </div>
        </form>
      </Modal>

      {/* EVENT DETAILS MODAL */}
      <Modal
        isOpen={showEventDetailsModal}
        onClose={() => {
          setShowEventDetailsModal(false);
          setSelectedEvent(null);
        }}
        title="🎉 Event Details"
        size="md"
      >
        {selectedEvent && (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '2rem'
            }}>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#1f2937',
                margin: '0'
              }}>{selectedEvent.title}</h3>
              <span style={{
                background: getStatusColor(selectedEvent.status) + '20',
                color: getStatusColor(selectedEvent.status),
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.825rem',
                fontWeight: '600'
              }}>{selectedEvent.status}</span>
            </div>

            <div style={{
              background: '#f8fafc',
              padding: '1.5rem',
              borderRadius: '12px',
              marginBottom: '1.5rem'
            }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                Event Information
              </h4>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem'
                }}>
                  <div>
                    <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>📅 Date</span>
                    <div style={{ fontWeight: '600', color: '#1f2937', marginTop: '0.25rem' }}>
                      {new Date(selectedEvent.date).toLocaleDateString('en-IN')}
                    </div>
                  </div>
                  <div>
                    <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>🕐 Time</span>
                    <div style={{ fontWeight: '600', color: '#1f2937', marginTop: '0.25rem' }}>
                      {selectedEvent.time}
                    </div>
                  </div>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>📍 Venue</span>
                  <div style={{ fontWeight: '600', color: '#1f2937', marginTop: '0.25rem' }}>
                    {selectedEvent.venue}
                  </div>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>🎪 Event Type</span>
                  <div style={{ fontWeight: '600', color: '#1f2937', marginTop: '0.25rem' }}>
                    {selectedEvent.eventType}
                  </div>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Description</span>
                  <div style={{ fontWeight: '600', color: '#1f2937', marginTop: '0.25rem' }}>
                    {selectedEvent.description}
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                background: '#f8fafc',
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Expected Guests
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937' }}>
                  👥 {selectedEvent.expectedGuests}
                </div>
              </div>
              <div style={{
                background: '#f8fafc',
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Ticket Price
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#10b981' }}>
                  ₹{selectedEvent.ticketPrice}
                </div>
              </div>
              <div style={{
                background: '#f8fafc',
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Registrations
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#8b5cf6' }}>
                  {selectedEvent.registrations}
                </div>
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: '1rem',
              borderRadius: '12px',
              textAlign: 'center',
              color: 'white'
            }}>
              <div style={{ fontSize: '0.875rem', marginBottom: '0.25rem', opacity: 0.9 }}>
                Organizer
              </div>
              <div style={{ fontSize: '1.125rem', fontWeight: '600' }}>
                {selectedEvent.organizer}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ManagerDashboard;
