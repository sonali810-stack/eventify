// src/pages/owner/OwnerDashboard.js (COMPLETE WORKING VERSION)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showCreateManagerModal, setShowCreateManagerModal] = useState(false);
  const [showCreateOfferModal, setShowCreateOfferModal] = useState(false);
  const [showCreateEventModal, setShowCreateEventModal] = useState(false);
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);
  const [showEditOfferModal, setShowEditOfferModal] = useState(false);
  const [showEditEventModal, setShowEditEventModal] = useState(false);
  const [showEditPropertyModal, setShowEditPropertyModal] = useState(false);
  const [showPropertyDetailsModal, setShowPropertyDetailsModal] = useState(false);
  const [showEditManagerModal, setShowEditManagerModal] = useState(false);
  const [showEventDetailsModal, setShowEventDetailsModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedManager, setSelectedManager] = useState(null);
  const [activeFilter, setActiveFilter] = useState('pending');

  // Mock data - Starting with some sample data
  const [ownerStats, setOwnerStats] = useState({
    totalProperties: 2,
    activeManagers: 1,
    monthlyRevenue: '₹45,000',
    totalBookings: 8,
    pendingBookingRequests: 2
  });

  // Sample data arrays
  const [properties, setProperties] = useState([
    {
      id: 1,
      name: 'Grand Celebration Hall',
      location: 'Mumbai, Maharashtra',
      capacity: 300,
      pricePerDay: 50000,
      amenities: ['AC', 'Parking', 'Catering', 'Sound System'],
      images: ['https://via.placeholder.com/400x300?text=Grand+Hall'],
      description: 'Beautiful hall for weddings and celebrations',
      type: 'Banquet Hall',
      availability: 'Available'
    },
    {
      id: 2,
      name: 'Rooftop Garden Venue',
      location: 'Delhi, NCR',
      capacity: 150,
      pricePerDay: 35000,
      amenities: ['Garden View', 'Outdoor Setup', 'Parking'],
      images: ['https://via.placeholder.com/400x300?text=Rooftop+Garden'],
      description: 'Scenic rooftop venue perfect for intimate gatherings',
      type: 'Outdoor',
      availability: 'Available'
    }
  ]);

  const [managers, setManagers] = useState([
    {
      id: 1,
      name: 'Rajesh Kumar',
      email: 'rajesh@eventify.com',
      phone: '+91-9876543210',
      assignedProperties: ['Grand Celebration Hall'],
      status: 'Active',
      joinedDate: '2024-01-15'
    }
  ]);

  const [offers, setOffers] = useState([
    {
      id: 1,
      title: 'Weekend Special - 20% Off',
      discount: '20%',
      validFrom: '2024-10-01',
      validTill: '2024-12-31',
      applicableProperties: ['Grand Celebration Hall', 'Rooftop Garden Venue'],
      description: 'Special discount for weekend bookings',
      status: 'Active'
    }
  ]);

  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Diwali Celebration 2024',
      date: '2024-11-12',
      time: '7:00 PM',
      venue: 'Grand Celebration Hall',
      expectedGuests: 200,
      eventType: 'Festival',
      description: 'Grand Diwali celebration with cultural programs',
      ticketPrice: 500,
      organizer: 'Owner',
      status: 'Upcoming'
    }
  ]);

  // NEW BOOKING REQUESTS DATA
  const [bookingRequests, setBookingRequests] = useState([
    {
      id: 'REQ001',
      agencyName: 'Elite Events Agency',
      agentName: 'Arjun Sharma',
      agentEmail: 'arjun@eliteevents.com',
      agentPhone: '+91-9876543210',
      propertyName: 'Grand Celebration Hall',
      eventType: 'Wedding',
      eventName: 'Rahul & Priya Wedding',
      eventDate: '2024-11-15',
      eventTime: '6:00 PM',
      guests: 300,
      duration: '6 hours',
      budget: '₹1,50,000',
      specialRequirements: 'Floral decoration, DJ setup, catering for 300 guests',
      requestDate: '2024-10-10',
      status: 'pending',
      commission: '12%'
    },
    {
      id: 'REQ002',
      agencyName: 'Dream Makers Events',
      agentName: 'Sneha Patel',
      agentEmail: 'sneha@dreammakers.com',
      agentPhone: '+91-9876543211',
      propertyName: 'Rooftop Garden Venue',
      eventType: 'Corporate',
      eventName: 'TechCorp Annual Meet',
      eventDate: '2024-11-20',
      eventTime: '10:00 AM',
      guests: 150,
      duration: '8 hours',
      budget: '₹80,000',
      specialRequirements: 'Projector setup, conference seating, lunch arrangement',
      requestDate: '2024-10-12',
      status: 'pending',
      commission: '10%'
    },
    {
      id: 'REQ003',
      agencyName: 'Celebration Central',
      agentName: 'Vikash Kumar',
      agentEmail: 'vikash@celebration.com',
      agentPhone: '+91-9876543212',
      propertyName: 'Grand Celebration Hall',
      eventType: 'Birthday',
      eventName: 'Aarav 21st Birthday',
      eventDate: '2024-10-25',
      eventTime: '7:00 PM',
      guests: 100,
      duration: '4 hours',
      budget: '₹45,000',
      specialRequirements: 'Birthday theme decoration, cake arrangement, music system',
      requestDate: '2024-10-08',
      status: 'approved',
      commission: '15%'
    },
    {
      id: 'REQ004',
      agencyName: 'Royal Events',
      agentName: 'Meera Singh',
      agentEmail: 'meera@royalevents.com',
      agentPhone: '+91-9876543213',
      propertyName: 'Rooftop Garden Venue',
      eventType: 'Anniversary',
      eventName: '25th Anniversary Celebration',
      eventDate: '2024-11-30',
      eventTime: '8:00 PM',
      guests: 80,
      duration: '3 hours',
      budget: '₹35,000',
      specialRequirements: 'Romantic lighting, live music, dinner setup',
      requestDate: '2024-10-14',
      status: 'rejected',
      commission: '12%'
    }
  ]);

  // PROFILE DATA
  const [profileData, setProfileData] = useState({
    fullName: 'Property Owner',
    email: 'owner@eventify.com',
    phone: '+91-9876543210',
    address: 'Mumbai, Maharashtra',
    businessName: 'Premium Properties Ltd',
    gstNumber: 'GST123456789',
    panNumber: 'ABCDE1234F',
    bankAccount: 'XXXX-XXXX-XXXX-1234',
    ifscCode: 'HDFC0001234'
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    emailNotifications: true,
    smsAlerts: false,
    loginAlerts: true,
    dataBackup: true
  });

  // Form states
  const [propertyData, setPropertyData] = useState({
    name: '', location: '', capacity: '', pricePerDay: '', description: '',
    type: '', amenities: [], images: []
  });

  const [managerData, setManagerData] = useState({
    name: '', email: '', phone: '', username: '', password: '', assignedProperties: []
  });

  const [offerData, setOfferData] = useState({
    title: '', discount: '', validFrom: '', validTill: '',
    applicableProperties: [], description: '', termsConditions: ''
  });

  const [eventData, setEventData] = useState({
    title: '', date: '', time: '', venue: '', expectedGuests: '',
    eventType: '', description: '', ticketPrice: '', organizer: 'Owner'
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    navigate('/');
  };

  // BOOKING REQUEST HANDLERS
  const handleApproveBooking = (requestId) => {
    setBookingRequests(prev =>
      prev.map(req =>
        req.id === requestId
          ? { ...req, status: 'approved' }
          : req
      )
    );
    setOwnerStats(prev => ({
      ...prev,
      pendingBookingRequests: prev.pendingBookingRequests - 1,
      totalBookings: prev.totalBookings + 1
    }));
    alert('Booking request approved! Agency will be notified.');
  };

  const handleRejectBooking = (requestId) => {
    setBookingRequests(prev =>
      prev.map(req =>
        req.id === requestId
          ? { ...req, status: 'rejected' }
          : req
      )
    );
    setOwnerStats(prev => ({
      ...prev,
      pendingBookingRequests: prev.pendingBookingRequests - 1
    }));
    alert('Booking request rejected. Agency will be notified.');
  };

  // PROFILE HANDLERS
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    alert('Profile updated successfully!');
  };

  const handlePasswordChange = () => {
    alert('Password change form would open here');
  };

  const handleSecurityToggle = (setting) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  // Property form handlers
  const handlePropertySubmit = (e) => {
    e.preventDefault();
    const newProperty = {
      id: Date.now(),
      ...propertyData,
      capacity: parseInt(propertyData.capacity),
      pricePerDay: parseInt(propertyData.pricePerDay),
      availability: 'Available',
      images: propertyData.images.length > 0 ? propertyData.images : ['https://via.placeholder.com/400x300?text=New+Property']
    };
    setProperties([...properties, newProperty]);
    setOwnerStats(prev => ({ ...prev, totalProperties: prev.totalProperties + 1 }));
    setShowAddPropertyModal(false);
    setPropertyData({
      name: '', location: '', capacity: '', pricePerDay: '', description: '',
      type: '', amenities: [], images: []
    });
    alert('Property added successfully!');
  };

  // Manager form handlers
  const handleManagerSubmit = (e) => {
    e.preventDefault();
    const newManager = {
      id: Date.now(),
      ...managerData,
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0]
    };
    setManagers([...managers, newManager]);
    setOwnerStats(prev => ({ ...prev, activeManagers: prev.activeManagers + 1 }));
    setShowCreateManagerModal(false);
    setManagerData({ name: '', email: '', phone: '', username: '', password: '', assignedProperties: [] });
    alert('Manager created successfully!');
  };

  // Offer form handlers
  const handleOfferSubmit = (e) => {
    e.preventDefault();
    const newOffer = {
      id: Date.now(),
      ...offerData,
      status: 'Active'
    };
    setOffers([...offers, newOffer]);
    setShowCreateOfferModal(false);
    setOfferData({
      title: '', discount: '', validFrom: '', validTill: '',
      applicableProperties: [], description: '', termsConditions: ''
    });
    alert('Offer created successfully!');
  };

  // Event form handlers
  const handleEventSubmit = (e) => {
    e.preventDefault();
    const newEvent = {
      id: Date.now(),
      ...eventData,
      expectedGuests: parseInt(eventData.expectedGuests),
      ticketPrice: parseInt(eventData.ticketPrice),
      status: 'Upcoming'
    };
    setEvents([...events, newEvent]);
    setShowCreateEventModal(false);
    setEventData({
      title: '', date: '', time: '', venue: '', expectedGuests: '',
      eventType: '', description: '', ticketPrice: '', organizer: 'Owner'
    });
    alert('Event created successfully!');
  };

  // Property edit and view handlers
  const handleEditProperty = (property) => {
    setSelectedProperty(property);
    setPropertyData({
      name: property.name,
      location: property.location,
      capacity: property.capacity.toString(),
      pricePerDay: property.pricePerDay.toString(),
      description: property.description,
      type: property.type,
      amenities: property.amenities,
      images: property.images
    });
    setShowEditPropertyModal(true);
  };

  const handleUpdateProperty = (e) => {
    e.preventDefault();
    setProperties(properties.map(property =>
      property.id === selectedProperty.id
        ? {
          ...property,
          ...propertyData,
          capacity: parseInt(propertyData.capacity),
          pricePerDay: parseInt(propertyData.pricePerDay)
        }
        : property
    ));
    setShowEditPropertyModal(false);
    setSelectedProperty(null);
    setPropertyData({
      name: '', location: '', capacity: '', pricePerDay: '', description: '',
      type: '', amenities: [], images: []
    });
    alert('Property updated successfully!');
  };

  const handleViewPropertyDetails = (property) => {
    setSelectedProperty(property);
    setShowPropertyDetailsModal(true);
  };

  // Manager edit handler
  const handleEditManager = (manager) => {
    setSelectedManager(manager);
    setManagerData({
      name: manager.name,
      email: manager.email,
      phone: manager.phone,
      username: manager.username || '',
      password: '',
      assignedProperties: manager.assignedProperties
    });
    setShowEditManagerModal(true);
  };

  const handleUpdateManager = (e) => {
    e.preventDefault();
    setManagers(managers.map(manager =>
      manager.id === selectedManager.id
        ? { ...manager, ...managerData }
        : manager
    ));
    setShowEditManagerModal(false);
    setSelectedManager(null);
    setManagerData({ name: '', email: '', phone: '', username: '', password: '', assignedProperties: [] });
    alert('Manager updated successfully!');
  };

  // Offer edit and deactivate handlers
  const handleEditOffer = (offer) => {
    setSelectedOffer(offer);
    setOfferData({
      title: offer.title,
      discount: offer.discount,
      validFrom: offer.validFrom,
      validTill: offer.validTill,
      applicableProperties: offer.applicableProperties,
      description: offer.description,
      termsConditions: offer.termsConditions || ''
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
      applicableProperties: [], description: '', termsConditions: ''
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

  // Event edit and view handlers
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
      eventType: '', description: '', ticketPrice: '', organizer: 'Owner'
    });
    alert('Event updated successfully!');
  };

  const handleViewEventDetails = (event) => {
    setSelectedEvent(event);
    setShowEventDetailsModal(true);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setPropertyData(prev => ({ ...prev, images: [...prev.images, ...imageUrls] }));
  };

  const removeImage = (index) => {
    setPropertyData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleAmenityChange = (amenity) => {
    setPropertyData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved': case 'confirmed': case 'active': return '#10B981';
      case 'pending': case 'under review': case 'upcoming': return '#F59E0B';
      case 'rejected': case 'cancelled': case 'failed': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const filteredBookingRequests = bookingRequests.filter(request =>
    activeFilter === 'all' ? true : request.status === activeFilter
  );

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
              <span style={{ fontSize: '1.8rem', filter: 'brightness(0) invert(1)' }}>🏠</span>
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
              }}>Owner Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <div style={{ flex: 1, padding: '1rem 0', overflow: 'auto' }}>
          {[
            { id: 'overview', icon: '📊', name: 'Overview', badge: null },
            { id: 'properties', icon: '🏢', name: 'My Properties', badge: ownerStats.totalProperties },
            { id: 'managers', icon: '👥', name: 'Managers', badge: ownerStats.activeManagers },
            { id: 'booking-requests', icon: '📋', name: 'Booking Requests', badge: ownerStats.pendingBookingRequests },
            { id: 'offers', icon: '🎯', name: 'Offers', badge: offers.length },
            { id: 'events', icon: '🎉', name: 'Events', badge: events.length },
            { id: 'profile', icon: '👤', name: 'Profile & Security', badge: null }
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
                <span className={item.id === 'booking-requests' && item.badge > 0 ? 'notification-badge' : ''} style={{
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
              🏠
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.925rem' }}>
                Property Owner
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                owner@eventify.com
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
              Welcome, Property Owner! 👋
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
                placeholder="Search properties, bookings..."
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
              }}>{ownerStats.pendingBookingRequests}</div>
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
                  { title: 'Total Properties', value: ownerStats.totalProperties, icon: '🏢', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.1)' },
                  { title: 'Active Managers', value: ownerStats.activeManagers, icon: '👥', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.1)' },
                  { title: 'Monthly Revenue', value: ownerStats.monthlyRevenue, icon: '💰', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.1)' },
                  { title: 'Total Bookings', value: ownerStats.totalBookings, icon: '📅', color: '#8b5cf6', bgColor: 'rgba(139, 92, 246, 0.1)' },
                  { title: 'Booking Requests', value: ownerStats.pendingBookingRequests, icon: '📋', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.1)', clickable: true, onClick: () => setActiveTab('booking-requests') }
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
                    { icon: '🏢', title: 'Add Property', gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', onClick: () => setShowAddPropertyModal(true) },
                    { icon: '👥', title: 'Create Manager', gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', onClick: () => setShowCreateManagerModal(true) },
                    { icon: '🎯', title: 'Create Offer', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', onClick: () => setShowCreateOfferModal(true) },
                    { icon: '🎉', title: 'Organize Event', gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', onClick: () => setShowCreateEventModal(true) },
                    { icon: '📋', title: 'Review Requests', gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', onClick: () => setActiveTab('booking-requests') }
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

          {/* PROPERTIES TAB */}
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
                }}>🏢 My Properties</h2>
                <button
                  className="hover-lift"
                  onClick={() => setShowAddPropertyModal(true)}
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
                  + Add Property
                </button>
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
                        background: '#10b98120',
                        color: '#10b981',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.825rem',
                        fontWeight: '600'
                      }}>{property.availability}</span>
                    </div>

                    <p style={{
                      color: '#6b7280',
                      fontSize: '0.925rem',
                      marginBottom: '1rem'
                    }}>📍 {property.location}</p>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '1rem',
                      marginBottom: '1.5rem',
                      padding: '1rem',
                      background: '#f8fafc',
                      borderRadius: '8px'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Capacity</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1f2937' }}>{property.capacity} guests</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Price per Day</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#10b981' }}>₹{property.pricePerDay.toLocaleString()}</div>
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
                        onClick={() => handleEditProperty(property)}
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
                        onClick={() => handleViewPropertyDetails(property)}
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

          {/* MANAGERS TAB */}
          {activeTab === 'managers' && (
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
                }}>👥 Manager Management</h2>
                <button
                  className="hover-lift"
                  onClick={() => setShowCreateManagerModal(true)}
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
                  + Create Manager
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
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Manager</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Email</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Phone</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Assigned Properties</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                        <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {managers.map((manager, index) => (
                        <tr key={index} className="hover-lift" style={{ borderBottom: '1px solid #f8fafc' }}>
                          <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                              width: '40px', height: '40px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: 'white', fontWeight: '600'
                            }}>{manager.name[0]}</div>
                            <span style={{ fontWeight: '500', color: '#1f2937' }}>{manager.name}</span>
                          </td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{manager.email}</td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{manager.phone}</td>
                          <td style={{ padding: '1rem', color: '#1f2937' }}>{manager.assignedProperties.join(', ')}</td>
                          <td style={{ padding: '1rem' }}>
                            <span style={{
                              background: '#10b98120', color: '#10b981',
                              padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.825rem', fontWeight: '600'
                            }}>{manager.status}</span>
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <button
                              onClick={() => handleEditManager(manager)}
                              className="hover-lift"
                              style={{
                                background: 'rgba(102, 126, 234, 0.1)',
                                border: '1px solid #667eea',
                                borderRadius: '6px',
                                padding: '0.5rem 0.75rem',
                                cursor: 'pointer',
                                fontSize: '0.825rem',
                                color: '#667eea',
                                fontWeight: '500'
                              }}
                            >Edit</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* BOOKING REQUESTS TAB */}
          {activeTab === 'booking-requests' && (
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
                }}>📋 Booking Requests</h2>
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
                  📊 Export Report
                </button>
              </div>

              {/* Filter Tabs */}
              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1rem',
                marginBottom: '2rem',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                border: '1px solid #f1f5f9'
              }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {[
                    { id: 'all', label: 'All Requests', count: bookingRequests.length },
                    { id: 'pending', label: 'Pending', count: bookingRequests.filter(r => r.status === 'pending').length },
                    { id: 'approved', label: 'Approved', count: bookingRequests.filter(r => r.status === 'approved').length },
                    { id: 'rejected', label: 'Rejected', count: bookingRequests.filter(r => r.status === 'rejected').length }
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setActiveFilter(filter.id)}
                      className="hover-lift"
                      style={{
                        background: activeFilter === filter.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                        color: activeFilter === filter.id ? 'white' : '#6b7280',
                        border: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '8px',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        textTransform: 'capitalize'
                      }}
                    >
                      {filter.label} ({filter.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Booking Requests */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
                gap: '2rem'
              }}>
                {filteredBookingRequests.map((request, index) => (
                  <div key={request.id} className="hover-lift card-gradient" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: `2px solid ${getStatusColor(request.status)}20`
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
                        }}>{request.eventName}</h3>
                        <p style={{
                          fontSize: '0.925rem',
                          color: '#667eea',
                          margin: '0',
                          fontWeight: '600'
                        }}>#{request.id}</p>
                      </div>
                      <span style={{
                        background: getStatusColor(request.status) + '20',
                        color: getStatusColor(request.status),
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.825rem',
                        fontWeight: '600',
                        textTransform: 'capitalize'
                      }}>{request.status}</span>
                    </div>

                    {/* Agency Info */}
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
                      }}>📢 {request.agencyName}</h4>
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '0.5rem',
                        fontSize: '0.875rem',
                        color: '#6b7280'
                      }}>
                        <div><strong>Agent:</strong> {request.agentName}</div>
                        <div><strong>Email:</strong> {request.agentEmail}</div>
                        <div><strong>Phone:</strong> {request.agentPhone}</div>
                        <div><strong>Commission:</strong> {request.commission}</div>
                      </div>
                    </div>

                    {/* Event Details */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '1rem',
                      marginBottom: '1.5rem',
                      fontSize: '0.925rem'
                    }}>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Property</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>🏢 {request.propertyName}</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Event Type</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>🎉 {request.eventType}</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Date & Time</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>📅 {new Date(request.eventDate).toLocaleDateString('en-IN')} at {request.eventTime}</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Guests</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>👥 {request.guests} people</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Duration</div>
                        <div style={{ color: '#1f2937', fontWeight: '600' }}>⏰ {request.duration}</div>
                      </div>
                      <div>
                        <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Budget</div>
                        <div style={{ color: '#10b981', fontWeight: '700', fontSize: '1rem' }}>{request.budget}</div>
                      </div>
                    </div>

                    {/* Special Requirements */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ color: '#6b7280', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Special Requirements</div>
                      <div style={{
                        color: '#1f2937',
                        fontSize: '0.925rem',
                        padding: '0.75rem',
                        background: '#f8fafc',
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>{request.specialRequirements}</div>
                    </div>

                    {/* Request Date */}
                    <div style={{
                      fontSize: '0.825rem',
                      color: '#6b7280',
                      marginBottom: '1.5rem'
                    }}>
                      Requested on: {new Date(request.requestDate).toLocaleDateString('en-IN')}
                    </div>

                    {/* Action Buttons */}
                    {request.status === 'pending' ? (
                      <div style={{
                        display: 'flex',
                        gap: '1rem'
                      }}>
                        <button
                          className="hover-lift"
                          onClick={() => handleRejectBooking(request.id)}
                          style={{
                            flex: 1,
                            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                            border: 'none',
                            color: 'white',
                            borderRadius: '8px',
                            padding: '0.875rem',
                            cursor: 'pointer',
                            fontSize: '0.925rem',
                            fontWeight: '600',
                            fontFamily: 'inherit'
                          }}
                        >
                          ❌ Reject
                        </button>
                        <button
                          className="hover-lift"
                          onClick={() => handleApproveBooking(request.id)}
                          style={{
                            flex: 1,
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            border: 'none',
                            color: 'white',
                            borderRadius: '8px',
                            padding: '0.875rem',
                            cursor: 'pointer',
                            fontSize: '0.925rem',
                            fontWeight: '600',
                            fontFamily: 'inherit'
                          }}
                        >
                          ✅ Approve
                        </button>
                      </div>
                    ) : (
                      <div style={{
                        textAlign: 'center',
                        padding: '0.875rem',
                        background: getStatusColor(request.status) + '10',
                        color: getStatusColor(request.status),
                        borderRadius: '8px',
                        fontWeight: '600',
                        fontSize: '0.925rem'
                      }}>
                        {request.status === 'approved' && '✅ Request Approved'}
                        {request.status === 'rejected' && '❌ Request Rejected'}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OFFERS TAB */}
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
                  + New Offer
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
                        background: '#10b98120',
                        color: '#10b981',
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

          {/* EVENTS TAB */}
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
                        background: '#f59e0b20',
                        color: '#f59e0b',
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
                      <div><strong style={{ color: '#1f2937' }}>👥 {event.expectedGuests} guests</strong></div>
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
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Event Type</div>
                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>{event.eventType}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Ticket Price</div>
                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#10b981' }}>₹{event.ticketPrice}</div>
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

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="fade-in-up">
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '2rem'
              }}>👤 Profile & Security</h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '2rem'
              }}>
                {/* Profile Information */}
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
                    marginBottom: '2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    📝 Profile Information
                  </h3>

                  <form onSubmit={handleProfileUpdate}>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '2rem',
                      marginBottom: '2rem'
                    }}>
                      <div>
                        <label style={{
                          display: 'block',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: '#1f2937'
                        }}>Full Name</label>
                        <input
                          type="text"
                          value={profileData.fullName}
                          onChange={(e) => setProfileData(prev => ({ ...prev, fullName: e.target.value }))}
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
                        <label style={{
                          display: 'block',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: '#1f2937'
                        }}>Email Address</label>
                        <input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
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
                        <label style={{
                          display: 'block',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: '#1f2937'
                        }}>Phone Number</label>
                        <input
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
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
                        <label style={{
                          display: 'block',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: '#1f2937'
                        }}>Address</label>
                        <input
                          type="text"
                          value={profileData.address}
                          onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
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

                    <h4 style={{
                      fontSize: '1.25rem',
                      fontWeight: '600',
                      color: '#1f2937',
                      marginBottom: '1rem'
                    }}>Business Information</h4>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '2rem',
                      marginBottom: '2rem'
                    }}>
                      <div>
                        <label style={{
                          display: 'block',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: '#1f2937'
                        }}>Business Name</label>
                        <input
                          type="text"
                          value={profileData.businessName}
                          onChange={(e) => setProfileData(prev => ({ ...prev, businessName: e.target.value }))}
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
                        <label style={{
                          display: 'block',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: '#1f2937'
                        }}>GST Number</label>
                        <input
                          type="text"
                          value={profileData.gstNumber}
                          onChange={(e) => setProfileData(prev => ({ ...prev, gstNumber: e.target.value }))}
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
                        <label style={{
                          display: 'block',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: '#1f2937'
                        }}>PAN Number</label>
                        <input
                          type="text"
                          value={profileData.panNumber}
                          onChange={(e) => setProfileData(prev => ({ ...prev, panNumber: e.target.value }))}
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
                        <label style={{
                          display: 'block',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: '#1f2937'
                        }}>Bank Account</label>
                        <input
                          type="text"
                          value={profileData.bankAccount}
                          onChange={(e) => setProfileData(prev => ({ ...prev, bankAccount: e.target.value }))}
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

                    <div style={{ textAlign: 'right' }}>
                      <button
                        type="submit"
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
                        💾 Update Profile
                      </button>
                    </div>
                  </form>
                </div>

                {/* Security Settings */}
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
                    marginBottom: '2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    🔐 Security Settings
                  </h3>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gap: '1.5rem',
                    marginBottom: '2rem'
                  }}>
                    {[
                      { key: 'twoFactorAuth', label: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account' },
                      { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive important updates via email' },
                      { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Get instant notifications on your mobile' },
                      { key: 'loginAlerts', label: 'Login Alerts', desc: 'Get notified when someone logs into your account' },
                      { key: 'dataBackup', label: 'Automatic Data Backup', desc: 'Automatically backup your data daily' }
                    ].map((setting) => (
                      <div key={setting.key} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1.5rem',
                        background: '#f8fafc',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            fontSize: '1rem',
                            fontWeight: '600',
                            color: '#1f2937',
                            marginBottom: '0.25rem'
                          }}>{setting.label}</div>
                          <div style={{
                            fontSize: '0.875rem',
                            color: '#6b7280'
                          }}>{setting.desc}</div>
                        </div>
                        <div
                          className="hover-lift"
                          onClick={() => handleSecurityToggle(setting.key)}
                          style={{
                            width: '60px',
                            height: '32px',
                            background: securitySettings[setting.key] ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : '#e5e7eb',
                            borderRadius: '16px',
                            position: 'relative',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <div style={{
                            width: '28px',
                            height: '28px',
                            background: 'white',
                            borderRadius: '50%',
                            position: 'absolute',
                            top: '2px',
                            left: securitySettings[setting.key] ? '30px' : '2px',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
                          }}></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Security Actions */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1rem'
                  }}>
                    <button
                      className="hover-lift"
                      onClick={handlePasswordChange}
                      style={{
                        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.925rem',
                        fontFamily: 'inherit'
                      }}
                    >
                      🔑 Change Password
                    </button>

                    <button className="hover-lift" style={{
                      background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '0.875rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '0.925rem',
                      fontFamily: 'inherit'
                    }}>
                      📱 Setup 2FA
                    </button>

                    <button className="hover-lift" style={{
                      background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '0.875rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '0.925rem',
                      fontFamily: 'inherit'
                    }}>
                      📊 Activity Log
                    </button>

                    <button className="hover-lift" style={{
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '0.875rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '0.925rem',
                      fontFamily: 'inherit'
                    }}>
                      💾 Download Data
                    </button>
                  </div>
                </div>

                {/* Account Statistics */}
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
                    marginBottom: '2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    📈 Account Statistics
                  </h3>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.5rem'
                  }}>
                    {[
                      { icon: '📅', label: 'Account Age', value: '8 months' },
                      { icon: '🏢', label: 'Properties Listed', value: ownerStats.totalProperties },
                      { icon: '💰', label: 'Total Earnings', value: '₹2,45,000' },
                      { icon: '⭐', label: 'Average Rating', value: '4.8/5' },
                      { icon: '👥', label: 'Managers Created', value: ownerStats.activeManagers },
                      { icon: '📋', label: 'Requests Handled', value: bookingRequests.length }
                    ].map((stat, index) => (
                      <div key={index} className="card-gradient hover-lift" style={{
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
            </div>
          )}
        </div>
      </div>

      {/* ALL MODALS - THESE REMAIN THE SAME AS BEFORE */}
      {/* You can add the modals here as they were working before */}

      {/* ADD PROPERTY MODAL */}
      <Modal
        isOpen={showAddPropertyModal}
        onClose={() => setShowAddPropertyModal(false)}
        title="🏢 Add New Property"
        size="lg"
      >
        <form onSubmit={handlePropertySubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Property Name *
              </label>
              <input
                type="text"
                value={propertyData.name}
                onChange={(e) => setPropertyData(prev => ({ ...prev, name: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="Enter property name"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Location *
              </label>
              <input
                type="text"
                value={propertyData.location}
                onChange={(e) => setPropertyData(prev => ({ ...prev, location: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="City, State"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Capacity (guests) *
              </label>
              <input
                type="number"
                value={propertyData.capacity}
                onChange={(e) => setPropertyData(prev => ({ ...prev, capacity: e.target.value }))}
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

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Price per Day (₹) *
              </label>
              <input
                type="number"
                value={propertyData.pricePerDay}
                onChange={(e) => setPropertyData(prev => ({ ...prev, pricePerDay: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="50000"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Property Type *
              </label>
              <select
                value={propertyData.type}
                onChange={(e) => setPropertyData(prev => ({ ...prev, type: e.target.value }))}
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
                <option value="Banquet Hall">Banquet Hall</option>
                <option value="Outdoor">Outdoor</option>
                <option value="Conference">Conference Room</option>
                <option value="Resort">Resort</option>
                <option value="Hotel">Hotel</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Description *
            </label>
            <textarea
              value={propertyData.description}
              onChange={(e) => setPropertyData(prev => ({ ...prev, description: e.target.value }))}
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
              placeholder="Describe your property..."
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Amenities
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
              {['AC', 'Parking', 'Catering', 'Sound System', 'Projector', 'WiFi', 'Garden View', 'Pool', 'Spa', 'Restaurant'].map((amenity) => (
                <label key={amenity} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={propertyData.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    style={{ width: '16px', height: '16px' }}
                  />
                  <span style={{ fontSize: '0.9rem', color: '#1f2937' }}>{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Property Images
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
            />
            {propertyData.images.length > 0 && (
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                {propertyData.images.map((image, index) => (
                  <div key={index} style={{ position: 'relative' }}>
                    <img
                      src={image}
                      alt={`Property ${index + 1}`}
                      style={{
                        width: '100px',
                        height: '100px',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-8px',
                        background: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '24px',
                        height: '24px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setShowAddPropertyModal(false)}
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
              Add Property
            </button>
          </div>
        </form>
      </Modal>

      {/* CREATE MANAGER MODAL */}
      <Modal
        isOpen={showCreateManagerModal}
        onClose={() => setShowCreateManagerModal(false)}
        title="👥 Create New Manager"
        size="md"
      >
        <form onSubmit={handleManagerSubmit}>
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Manager Name *
            </label>
            <input
              type="text"
              value={managerData.name}
              onChange={(e) => setManagerData(prev => ({ ...prev, name: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="Enter manager's full name"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Email Address *
            </label>
            <input
              type="email"
              value={managerData.email}
              onChange={(e) => setManagerData(prev => ({ ...prev, email: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="manager@example.com"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Phone Number *
            </label>
            <input
              type="tel"
              value={managerData.phone}
              onChange={(e) => setManagerData(prev => ({ ...prev, phone: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="+91-9876543210"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Username *
            </label>
            <input
              type="text"
              value={managerData.username}
              onChange={(e) => setManagerData(prev => ({ ...prev, username: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="Enter username for login"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Password *
            </label>
            <input
              type="password"
              value={managerData.password}
              onChange={(e) => setManagerData(prev => ({ ...prev, password: e.target.value }))}
              required
              minLength="6"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="Enter password (min 6 characters)"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Assign Properties
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {properties.map((property) => (
                <label key={property.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={managerData.assignedProperties.includes(property.name)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setManagerData(prev => ({
                          ...prev,
                          assignedProperties: [...prev.assignedProperties, property.name]
                        }));
                      } else {
                        setManagerData(prev => ({
                          ...prev,
                          assignedProperties: prev.assignedProperties.filter(p => p !== property.name)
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

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setShowCreateManagerModal(false)}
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
              Create Manager
            </button>
          </div>
        </form>
      </Modal>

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
                <option value="Wedding">Wedding</option>
                <option value="Corporate">Corporate</option>
                <option value="Birthday">Birthday</option>
                <option value="Festival">Festival</option>
                <option value="Conference">Conference</option>
                <option value="Party">Party</option>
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

      {/* EDIT PROPERTY MODAL */}
      <Modal
        isOpen={showEditPropertyModal}
        onClose={() => {
          setShowEditPropertyModal(false);
          setSelectedProperty(null);
          setPropertyData({
            name: '', location: '', capacity: '', pricePerDay: '', description: '',
            type: '', amenities: [], images: []
          });
        }}
        title="✏️ Edit Property"
        size="lg"
      >
        <form onSubmit={handleUpdateProperty}>
          {/* Same form fields as Add Property */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Property Name *
              </label>
              <input
                type="text"
                value={propertyData.name}
                onChange={(e) => setPropertyData(prev => ({ ...prev, name: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="Grand Celebration Hall"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Location *
              </label>
              <input
                type="text"
                value={propertyData.location}
                onChange={(e) => setPropertyData(prev => ({ ...prev, location: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="Mumbai, Maharashtra"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Capacity *
              </label>
              <input
                type="number"
                value={propertyData.capacity}
                onChange={(e) => setPropertyData(prev => ({ ...prev, capacity: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="300"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                Price per Day *
              </label>
              <input
                type="number"
                value={propertyData.pricePerDay}
                onChange={(e) => setPropertyData(prev => ({ ...prev, pricePerDay: e.target.value }))}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
                placeholder="50000"
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                setShowEditPropertyModal(false);
                setSelectedProperty(null);
                setPropertyData({
                  name: '', location: '', capacity: '', pricePerDay: '', description: '',
                  type: '', amenities: [], images: []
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
              Update Property
            </button>
          </div>
        </form>
      </Modal>

      {/* PROPERTY DETAILS MODAL */}
      <Modal
        isOpen={showPropertyDetailsModal}
        onClose={() => {
          setShowPropertyDetailsModal(false);
          setSelectedProperty(null);
        }}
        title="🏢 Property Details"
        size="lg"
      >
        {selectedProperty && (
          <div>
            <div style={{
              width: '100%',
              height: '300px',
              borderRadius: '12px',
              overflow: 'hidden',
              marginBottom: '2rem'
            }}>
              <img
                src={selectedProperty.images[0]}
                alt={selectedProperty.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>

            <h3 style={{
              fontSize: '1.75rem',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '1rem'
            }}>{selectedProperty.name}</h3>

            <p style={{
              color: '#6b7280',
              fontSize: '1rem',
              marginBottom: '2rem'
            }}>📍 {selectedProperty.location}</p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                background: '#f8fafc',
                padding: '1.5rem',
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Capacity
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937' }}>
                  {selectedProperty.capacity} guests
                </div>
              </div>
              <div style={{
                background: '#f8fafc',
                padding: '1.5rem',
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Price per Day
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#10b981' }}>
                  ₹{selectedProperty.pricePerDay.toLocaleString()}
                </div>
              </div>
              <div style={{
                background: '#f8fafc',
                padding: '1.5rem',
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  Type
                </div>
                <div style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937' }}>
                  {selectedProperty.type}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                Description
              </h4>
              <p style={{ color: '#6b7280', fontSize: '1rem', lineHeight: '1.6' }}>
                {selectedProperty.description}
              </p>
            </div>

            <div>
              <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                Amenities
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {selectedProperty.amenities.map((amenity, i) => (
                  <span key={i} style={{
                    background: '#667eea20',
                    color: '#667eea',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>{amenity}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* EDIT MANAGER MODAL */}
      <Modal
        isOpen={showEditManagerModal}
        onClose={() => {
          setShowEditManagerModal(false);
          setSelectedManager(null);
          setManagerData({ name: '', email: '', phone: '', username: '', password: '', assignedProperties: [] });
        }}
        title="✏️ Edit Manager"
        size="md"
      >
        <form onSubmit={handleUpdateManager}>
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Manager Name *
            </label>
            <input
              type="text"
              value={managerData.name}
              onChange={(e) => setManagerData(prev => ({ ...prev, name: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="Enter manager's full name"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Email Address *
            </label>
            <input
              type="email"
              value={managerData.email}
              onChange={(e) => setManagerData(prev => ({ ...prev, email: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="manager@example.com"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
              Phone Number *
            </label>
            <input
              type="tel"
              value={managerData.phone}
              onChange={(e) => setManagerData(prev => ({ ...prev, phone: e.target.value }))}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="+91-9876543210"
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                setShowEditManagerModal(false);
                setSelectedManager(null);
                setManagerData({ name: '', email: '', phone: '', username: '', password: '', assignedProperties: [] });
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
              Update Manager
            </button>
          </div>
        </form>
      </Modal>

      {/* EDIT OFFER MODAL - Reusing similar structure as Create Offer Modal */}
      <Modal
        isOpen={showEditOfferModal}
        onClose={() => {
          setShowEditOfferModal(false);
          setSelectedOffer(null);
          setOfferData({
            title: '', discount: '', validFrom: '', validTill: '',
            applicableProperties: [], description: '', termsConditions: ''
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

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                setShowEditOfferModal(false);
                setSelectedOffer(null);
                setOfferData({
                  title: '', discount: '', validFrom: '', validTill: '',
                  applicableProperties: [], description: '', termsConditions: ''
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

      {/* EDIT EVENT MODAL - Similar to Create Event Modal */}
      <Modal
        isOpen={showEditEventModal}
        onClose={() => {
          setShowEditEventModal(false);
          setSelectedEvent(null);
          setEventData({
            title: '', date: '', time: '', venue: '', expectedGuests: '',
            eventType: '', description: '', ticketPrice: '', organizer: 'Owner'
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
                <option value="Corporate">Corporate</option>
                <option value="Wedding">Wedding</option>
                <option value="Birthday">Birthday</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                setShowEditEventModal(false);
                setSelectedEvent(null);
                setEventData({
                  title: '', date: '', time: '', venue: '', expectedGuests: '',
                  eventType: '', description: '', ticketPrice: '', organizer: 'Owner'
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
            <h3 style={{
              fontSize: '1.75rem',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '2rem'
            }}>{selectedEvent.title}</h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                background: '#f8fafc',
                padding: '1.5rem',
                borderRadius: '12px'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  📅 Date
                </div>
                <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937' }}>
                  {new Date(selectedEvent.date).toLocaleDateString('en-IN')}
                </div>
              </div>
              <div style={{
                background: '#f8fafc',
                padding: '1.5rem',
                borderRadius: '12px'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  🕐 Time
                </div>
                <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937' }}>
                  {selectedEvent.time}
                </div>
              </div>
            </div>

            <div style={{
              background: '#f8fafc',
              padding: '1.5rem',
              borderRadius: '12px',
              marginBottom: '2rem'
            }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                Event Information
              </h4>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Venue: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedEvent.venue}</span>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Event Type: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedEvent.eventType}</span>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Expected Guests: </span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{selectedEvent.expectedGuests}</span>
                </div>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Ticket Price: </span>
                  <span style={{ fontWeight: '600', color: '#10b981' }}>₹{selectedEvent.ticketPrice}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                Description
              </h4>
              <p style={{ color: '#6b7280', fontSize: '1rem', lineHeight: '1.6' }}>
                {selectedEvent.description}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OwnerDashboard;

