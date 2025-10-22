import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './OwnerDashboard.css';

// Tab Components
import Overview from './Overview';
import MyProperties from './MyProperties';
import Managers from './Managers';
import BookingRequests from './BookingRequests';
import Offers from './Offers';
import Events from './Events';
import ProfileSecurity from './ProfileSecurity';

// Layout Components
import DashboardSidebar from './components/DashboardSidebar';
import DashboardHeader from './components/DashboardHeader';

// Modal Components
import AddPropertyModal from './modals/AddPropertyModal';
import EditPropertyModal from './modals/EditPropertyModal';
import PropertyDetailsModal from './modals/PropertyDetailsModal';
import CreateManagerModal from './modals/CreateManagerModal';
import EditManagerModal from './modals/EditManagerModal';
import CreateOfferModal from './modals/CreateOfferModal';
import EditOfferModal from './modals/EditOfferModal';
import CreateEventModal from './modals/CreateEventModal';
import EditEventModal from './modals/EditEventModal';
import EventDetailsModal from './modals/EventDetailsModal';

// Utilities
import { getStatusColor } from './utils/dashboardHelpers';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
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

  // Modal handler helper function
  const handleModalOpen = (modalType, data = null) => {
    // Set the appropriate data and show the specific modal
    switch (modalType) {
      case 'add-property':
        setShowAddPropertyModal(true);
        break;
      case 'edit-property':
        setSelectedProperty(data);
        setPropertyData({
          name: data.name,
          location: data.location,
          capacity: data.capacity,
          pricePerDay: data.pricePerDay,
          description: data.description,
          type: data.type,
          amenities: data.amenities,
          images: data.images
        });
        setShowEditPropertyModal(true);
        break;
      case 'property-details':
        setSelectedProperty(data);
        setShowPropertyDetailsModal(true);
        break;
      case 'create-manager':
        setShowCreateManagerModal(true);
        break;
      case 'edit-manager':
        setSelectedManager(data);
        setManagerData({
          name: data.name,
          email: data.email,
          phone: data.phone,
          username: data.username || '',
          password: '',
          assignedProperties: data.assignedProperties
        });
        setShowEditManagerModal(true);
        break;
      case 'create-offer':
        setShowCreateOfferModal(true);
        break;
      case 'edit-offer':
        setSelectedOffer(data);
        setOfferData({
          title: data.title,
          description: data.description,
          discount: data.discount,
          validUntil: data.validUntil,
          termsAndConditions: data.termsAndConditions,
          isActive: data.isActive
        });
        setShowEditOfferModal(true);
        break;
      case 'create-event':
        setShowCreateEventModal(true);
        break;
      case 'edit-event':
        setSelectedEvent(data);
        setEventData({
          title: data.title,
          description: data.description,
          date: data.date,
          time: data.time,
          location: data.location,
          maxAttendees: data.maxAttendees,
          price: data.price,
          category: data.category
        });
        setShowEditEventModal(true);
        break;
      case 'event-details':
        setSelectedEvent(data);
        setShowEventDetailsModal(true);
        break;
      default:
        console.warn('Unknown modal type:', modalType);
        break;
    }
  };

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
    const currentPassword = prompt('Enter your current password:');
    if (currentPassword) {
      const newPassword = prompt('Enter new password:');
      if (newPassword) {
        const confirmPassword = prompt('Confirm new password:');
        if (newPassword === confirmPassword) {
          alert('Password changed successfully!');
        } else {
          alert('Passwords do not match!');
        }
      }
    }
  };

  const handleSetup2FA = () => {
    alert('2FA Setup:\n\n1. Download an authenticator app (Google Authenticator, Authy)\n2. Scan the QR code that would appear\n3. Enter the verification code\n\nThis feature will be implemented in the next version.');
  };

  const handleViewActivityLog = () => {
    const activities = [
      '2024-12-20 10:30 AM - Login from Chrome on Windows',
      '2024-12-19 03:45 PM - Profile updated',
      '2024-12-19 02:15 PM - New property added: "Grand Ballroom"',
      '2024-12-18 11:20 AM - Password changed',
      '2024-12-18 09:00 AM - Login from Mobile App'
    ];
    alert('Recent Activity Log:\n\n' + activities.join('\n'));
  };

  const handleDownloadData = () => {
    const data = {
      profile: profileData,
      properties: properties,
      bookings: bookingRequests,
      offers: offers,
      events: events
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'eventify-owner-data.json';
    link.click();
    URL.revokeObjectURL(url);
    alert('Your data has been downloaded successfully!');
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

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      color: '#1f2937',
      display: 'flex'
    }}>

      <DashboardSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        ownerStats={ownerStats}
        offers={offers}
        events={events}
        handleLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <DashboardHeader
          activeTab={activeTab}
          ownerStats={ownerStats}
          handleModalOpen={handleModalOpen}
        />

        {/* Dashboard Content */}
        <div style={{
          flex: 1,
          padding: '2rem',
          background: '#f8fafc',
          overflow: 'auto'
        }}>
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <Overview
              ownerStats={ownerStats}
              setActiveTab={setActiveTab}
              handleModalOpen={handleModalOpen}
            />
          )}

          {/* PROPERTIES TAB */}
          {activeTab === 'properties' && (
            <MyProperties
              properties={properties}
              setShowAddPropertyModal={setShowAddPropertyModal}
              handleEditProperty={handleEditProperty}
              handleViewPropertyDetails={handleViewPropertyDetails}
            />
          )}

          {/* MANAGERS TAB */}
          {activeTab === 'managers' && (
            <Managers
              managers={managers}
              setShowCreateManagerModal={setShowCreateManagerModal}
              handleEditManager={handleEditManager}
            />
          )}

          {/* BOOKING REQUESTS TAB */}
          {activeTab === 'booking-requests' && (
            <BookingRequests
              bookingRequests={bookingRequests}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              getStatusColor={getStatusColor}
              handleApproveBooking={handleApproveBooking}
              handleRejectBooking={handleRejectBooking}
            />
          )}

          {/* OFFERS TAB */}
          {activeTab === 'offers' && (
            <Offers
              offers={offers}
              setShowCreateOfferModal={setShowCreateOfferModal}
              handleEditOffer={handleEditOffer}
              handleDeactivateOffer={handleDeactivateOffer}
            />
          )}

          {/* EVENTS TAB */}
          {activeTab === 'events' && (
            <Events
              events={events}
              setShowCreateEventModal={setShowCreateEventModal}
              handleEditEvent={handleEditEvent}
              handleViewEventDetails={handleViewEventDetails}
            />
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <ProfileSecurity
              profileData={profileData}
              setProfileData={setProfileData}
              securitySettings={securitySettings}
              ownerStats={ownerStats}
              bookingRequests={bookingRequests}
              handleProfileUpdate={handleProfileUpdate}
              handleSecurityToggle={handleSecurityToggle}
              handlePasswordChange={handlePasswordChange}
              handleSetup2FA={handleSetup2FA}
              handleViewActivityLog={handleViewActivityLog}
              handleDownloadData={handleDownloadData}
            />
          )}
        </div>
      </div>

      {/* MODALS */}
      <AddPropertyModal
        isOpen={showAddPropertyModal}
        onClose={() => setShowAddPropertyModal(false)}
        propertyData={propertyData}
        setPropertyData={setPropertyData}
        onSubmit={handlePropertySubmit}
        handleImageUpload={handleImageUpload}
        removeImage={removeImage}
        handleAmenityChange={handleAmenityChange}
      />

      <EditPropertyModal
        isOpen={showEditPropertyModal}
        onClose={() => {
          setShowEditPropertyModal(false);
          setSelectedProperty(null);
          setPropertyData({ name: '', location: '', capacity: '', pricePerDay: '', description: '', type: '', amenities: [], images: [] });
        }}
        propertyData={propertyData}
        setPropertyData={setPropertyData}
        selectedProperty={selectedProperty}
        onSubmit={handleUpdateProperty}
        handleImageUpload={handleImageUpload}
        removeImage={removeImage}
        handleAmenityChange={handleAmenityChange}
      />

      <PropertyDetailsModal
        isOpen={showPropertyDetailsModal}
        onClose={() => {
          setShowPropertyDetailsModal(false);
          setSelectedProperty(null);
        }}
        property={selectedProperty}
      />

      <CreateManagerModal
        isOpen={showCreateManagerModal}
        onClose={() => setShowCreateManagerModal(false)}
        managerData={managerData}
        setManagerData={setManagerData}
        properties={properties}
        onSubmit={handleManagerSubmit}
      />

      <EditManagerModal
        isOpen={showEditManagerModal}
        onClose={() => {
          setShowEditManagerModal(false);
          setSelectedManager(null);
          setManagerData({ name: '', email: '', phone: '', username: '', password: '', assignedProperties: [] });
        }}
        managerData={managerData}
        setManagerData={setManagerData}
        selectedManager={selectedManager}
        properties={properties}
        onSubmit={handleUpdateManager}
      />

      <CreateOfferModal
        isOpen={showCreateOfferModal}
        onClose={() => setShowCreateOfferModal(false)}
        offerData={offerData}
        setOfferData={setOfferData}
        properties={properties}
        onSubmit={handleOfferSubmit}
      />

      <EditOfferModal
        isOpen={showEditOfferModal}
        onClose={() => {
          setShowEditOfferModal(false);
          setSelectedOffer(null);
          setOfferData({
            title: '',
            description: '',
            discount: '',
            validFrom: '',
            validTill: '',
            applicableProperties: [],
            termsConditions: '',
            isActive: true
          });
        }}
        offerData={offerData}
        setOfferData={setOfferData}
        selectedOffer={selectedOffer}
        onSubmit={handleUpdateOffer}
      />

      <CreateEventModal
        isOpen={showCreateEventModal}
        onClose={() => setShowCreateEventModal(false)}
        eventData={eventData}
        setEventData={setEventData}
        properties={properties}
        onSubmit={handleEventSubmit}
      />

      <EditEventModal
        isOpen={showEditEventModal}
        onClose={() => {
          setShowEditEventModal(false);
          setSelectedEvent(null);
          setEventData({ title: '', description: '', date: '', time: '', location: '', maxAttendees: '', price: '', category: '' });
        }}
        eventData={eventData}
        setEventData={setEventData}
        selectedEvent={selectedEvent}
        properties={properties}
        onSubmit={handleUpdateEvent}
      />

      <EventDetailsModal
        isOpen={showEventDetailsModal}
        onClose={() => {
          setShowEventDetailsModal(false);
          setSelectedEvent(null);
        }}
        event={selectedEvent}
      />

    </div>
  );
};

export default OwnerDashboard;