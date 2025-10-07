// src/pages/owner/OwnerDashboard.js (Updated - Added Booking Requests Tab)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateManagerModal, setShowCreateManagerModal] = useState(false);
  const [showCreateOfferModal, setShowCreateOfferModal] = useState(false);
  const [showCreateEventModal, setShowCreateEventModal] = useState(false);
  const [showEditOfferModal, setShowEditOfferModal] = useState(false);
  const [showEditEventModal, setShowEditEventModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // NEW STATE FOR BOOKING REQUESTS
  const [activeFilter, setActiveFilter] = useState('pending');

  // Mock data - ALL ZEROS for initial state
  const ownerStats = {
    totalProperties: 0,
    activeManagers: 0,
    monthlyRevenue: '₹0',
    totalBookings: 0,
    pendingBookingRequests: 0  // NEW STAT FOR BOOKING REQUESTS
  };

  // Empty arrays for initial state (will show empty states)
  const managerAssignments = [];
  const offers = []; // Set to empty array - will show empty state
  const events = []; // Set to empty array - will show empty state
  const properties = [];
  
  // NEW EMPTY ARRAY FOR BOOKING REQUESTS
  const bookingRequests = []; // COMPLETELY EMPTY - NO BOOKING REQUESTS

  // Form states for modals
  const [offerData, setOfferData] = useState({
    title: '',
    discount: '',
    validFrom: '',
    validTill: '',
    applicableProperties: [],
    description: '',
    termsConditions: ''
  });

  const [eventData, setEventData] = useState({
    title: '',
    date: '',
    time: '',
    venue: '',
    expectedGuests: '',
    eventType: '',
    description: '',
    ticketPrice: '',
    organizer: 'Owner'
  });

  const handleLogout = () => {
    navigate('/owner/login');
  };

  // NEW BOOKING REQUEST HANDLERS
  const handleApproveBooking = (requestId) => {
    alert(`Booking request approved! Agency will be notified.`);
    // TODO: Add API call to approve booking
    // Example: await approveBookingRequest(requestId);
  };

  const handleRejectBooking = (requestId) => {
    alert(`Booking request rejected. Agency will be notified.`);
    // TODO: Add API call to reject booking
    // Example: await rejectBookingRequest(requestId);
  };

  const filteredBookingRequests = bookingRequests.filter(request => 
    activeFilter === 'all' ? true : request.status === activeFilter
  );

  // Offer handlers - Ready for backend integration
  const handleOfferSubmit = (e) => {
    e.preventDefault();
    alert('Offer created successfully!');
    setShowCreateOfferModal(false);
    setOfferData({
      title: '', discount: '', validFrom: '', validTill: '', 
      applicableProperties: [], description: '', termsConditions: ''
    });
    // TODO: Add API call to create offer
    // Example: await createOffer(offerData);
  };

  const handleEditOffer = (offer) => {
    setSelectedOffer(offer);
    setOfferData({
      title: offer.title,
      discount: offer.discount,
      validFrom: offer.validFrom || '',
      validTill: offer.validTill,
      applicableProperties: offer.applicableProperties || [],
      description: offer.description || '',
      termsConditions: offer.termsConditions || ''
    });
    setShowEditOfferModal(true);
    // TODO: Fetch offer details from backend
    // Example: const offerDetails = await getOffer(offer.id);
  };

  const handleViewOffer = (offer) => {
    alert(`Viewing offer: ${offer.title}\nDiscount: ${offer.discount}\nValid till: ${offer.validTill}`);
    // TODO: Navigate to offer details page or show modal
    // Example: navigate(`/owner/offers/${offer.id}`);
  };

  const handleUpdateOffer = (e) => {
    e.preventDefault();
    alert(`Offer "${selectedOffer.title}" updated successfully!`);
    setShowEditOfferModal(false);
    setSelectedOffer(null);
    setOfferData({
      title: '', discount: '', validFrom: '', validTill: '', 
      applicableProperties: [], description: '', termsConditions: ''
    });
    // TODO: Add API call to update offer
    // Example: await updateOffer(selectedOffer.id, offerData);
  };

  // Event handlers - Ready for backend integration
  const handleEventSubmit = (e) => {
    e.preventDefault();
    alert('Event created successfully!');
    setShowCreateEventModal(false);
    setEventData({
      title: '', date: '', time: '', venue: '', expectedGuests: '',
      eventType: '', description: '', ticketPrice: '', organizer: 'Owner'
    });
    // TODO: Add API call to create event
    // Example: await createEvent(eventData);
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setEventData({
      title: event.title,
      date: event.date,
      time: event.time || '',
      venue: event.venue,
      expectedGuests: event.expectedGuests,
      eventType: event.eventType || '',
      description: event.description || '',
      ticketPrice: event.ticketPrice || '',
      organizer: event.organizer
    });
    setShowEditEventModal(true);
    // TODO: Fetch event details from backend
    // Example: const eventDetails = await getEvent(event.id);
  };

  const handleViewEvent = (event) => {
    alert(`Viewing event: ${event.title}\nDate: ${event.date}\nVenue: ${event.venue}\nExpected: ${event.expectedGuests} guests`);
    // TODO: Navigate to event details page or show modal
    // Example: navigate(`/owner/events/${event.id}`);
  };

  const handleUpdateEvent = (e) => {
    e.preventDefault();
    alert(`Event "${selectedEvent.title}" updated successfully!`);
    setShowEditEventModal(false);
    setSelectedEvent(null);
    setEventData({
      title: '', date: '', time: '', venue: '', expectedGuests: '',
      eventType: '', description: '', ticketPrice: '', organizer: 'Owner'
    });
    // TODO: Add API call to update event
    // Example: await updateEvent(selectedEvent.id, eventData);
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
        {/* Navigation Tabs - ADDED BOOKING REQUESTS */}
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
                { id: 'profile', label: 'Profile & Security' },
                { id: 'booking-requests', label: 'Booking Requests' }  // NEW TAB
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

        {/* Overview Tab - ADDED 5TH STAT CARD FOR BOOKING REQUESTS */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats Cards - ALL ZEROS + NEW BOOKING REQUESTS CARD */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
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

              {/* NEW BOOKING REQUESTS CARD - CLICKABLE AND SHOWING 0 */}
              <div 
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => setActiveTab('booking-requests')}
                onMouseOver={(e) => {
                  e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #ef4444, #f87171)',
                    borderRadius: '12px',
                    marginRight: '1rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>📋</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#718096', margin: '0' }}>Booking Requests</p>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: '0' }}>{ownerStats.pendingBookingRequests}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions - ADDED BOOKING REQUESTS BUTTON */}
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
                  onClick={() => setShowCreateOfferModal(true)}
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
                  onClick={() => setShowCreateEventModal(true)}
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

                {/* NEW BOOKING REQUESTS QUICK ACTION */}
                <button
                  onClick={() => setActiveTab('booking-requests')}
                  style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #fed7d7, #feb2b2)',
                    border: '2px solid #f56565',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📋</div>
                  <p style={{ fontWeight: '600', color: '#2d3748', margin: '0' }}>Review Requests</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ALL YOUR EXISTING TABS REMAIN THE SAME - Manager Management, Offers, Events, Properties, Profile */}
        
        {/* Manager Management Tab - EMPTY STATE */}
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
            
            {/* Empty State */}
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👥</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>No Managers Yet</h3>
              <p style={{
                color: '#718096',
                fontSize: '1.1rem',
                marginBottom: '2rem',
                maxWidth: '500px',
                margin: '0 auto 2rem auto'
              }}>
                Create manager accounts to help manage your properties and handle bookings efficiently.
              </p>
              <button
                onClick={() => setShowCreateManagerModal(true)}
                style={{
                  background: '#38a169',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem'
                }}
              >
                Create Your First Manager
              </button>
            </div>
          </div>
        )}

        {/* Offers Tab - EMPTY STATE (but ready for data) */}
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
              <button 
                onClick={() => setShowCreateOfferModal(true)}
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
                Create New Offer
              </button>
            </div>
            
            {/* Show offers if available, otherwise empty state */}
            {offers.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '1.5rem'
              }}>
                {offers.map((offer) => (
                  <div key={offer.id} style={{
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    padding: '1.5rem',
                    border: '2px solid #c6f6d5'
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
                        margin: '0',
                        fontSize: '1.1rem'
                      }}>{offer.title}</h4>
                      <span style={{
                        background: '#c6f6d5',
                        color: '#2f855a',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {offer.status}
                      </span>
                    </div>
                    
                    <div style={{ marginBottom: '1.5rem' }}>
                      <p style={{
                        color: '#38a169',
                        fontWeight: 'bold',
                        fontSize: '1.5rem',
                        margin: '0 0 0.5rem 0'
                      }}>{offer.discount}</p>
                      <p style={{ color: '#718096', margin: '0.25rem 0', fontSize: '0.9rem' }}>
                        Valid till: <span style={{ fontWeight: '600' }}>{offer.validTill}</span>
                      </p>
                      <p style={{ color: '#718096', margin: '0.25rem 0', fontSize: '0.9rem' }}>
                        Applicable: <span style={{ fontWeight: '600' }}>{offer.applicableProperties}</span>
                      </p>
                    </div>
                    
                    {/* Small buttons with working handlers */}
                    <div style={{ 
                      display: 'flex', 
                      gap: '0.75rem',
                      justifyContent: 'flex-end'
                    }}>
                      <button 
                        onClick={() => handleEditOffer(offer)}
                        style={{
                          background: '#3182ce',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          minWidth: '80px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#2c5282'}
                        onMouseOut={(e) => e.target.style.background = '#3182ce'}
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleViewOffer(offer)}
                        style={{
                          background: '#38a169',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          minWidth: '80px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#2f855a'}
                        onMouseOut={(e) => e.target.style.background = '#38a169'}
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <div style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎯</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: '#2d3748',
                  marginBottom: '0.5rem'
                }}>No Offers Created</h3>
                <p style={{
                  color: '#718096',
                  fontSize: '1.1rem',
                  marginBottom: '2rem'
                }}>
                  Create special offers and discounts to attract more customers to your properties.
                </p>
                <button 
                  onClick={() => setShowCreateOfferModal(true)}
                  style={{
                    background: '#38a169',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem'
                  }}
                >
                  Create Your First Offer
                </button>
              </div>
            )}
          </div>
        )}

        {/* Events Tab - EMPTY STATE (but ready for data) */}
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
              <button 
                onClick={() => setShowCreateEventModal(true)}
                style={{
                  background: '#38a169',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Create New Event
              </button>
            </div>
            
            {/* Show events if available, otherwise empty state */}
            {events.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '1.5rem'
              }}>
                {events.map((event) => (
                  <div key={event.id} style={{
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    padding: '1.5rem',
                    border: '2px solid #fde68a'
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
                        margin: '0',
                        fontSize: '1.1rem'
                      }}>{event.title}</h4>
                      <span style={{
                        background: event.status === 'confirmed' ? '#c6f6d5' : '#fef3c7',
                        color: event.status === 'confirmed' ? '#2f855a' : '#92400e',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {event.status}
                      </span>
                    </div>
                    
                    <div style={{ marginBottom: '1.5rem' }}>
                      <p style={{ color: '#718096', margin: '0.25rem 0', fontSize: '0.9rem' }}>
                        Date: <span style={{ fontWeight: '600', color: '#2d3748' }}>{event.date}</span>
                      </p>
                      <p style={{ color: '#718096', margin: '0.25rem 0', fontSize: '0.9rem' }}>
                        Venue: <span style={{ fontWeight: '600', color: '#2d3748' }}>{event.venue}</span>
                      </p>
                      <p style={{ color: '#718096', margin: '0.25rem 0', fontSize: '0.9rem' }}>
                        Expected: <span style={{ fontWeight: '600', color: '#2d3748' }}>{event.expectedGuests} guests</span>
                      </p>
                    </div>
                    
                    {/* Small buttons with working handlers */}
                    <div style={{ 
                      display: 'flex', 
                      gap: '0.75rem',
                      justifyContent: 'flex-end'
                    }}>
                      <button 
                        onClick={() => handleEditEvent(event)}
                        style={{
                          background: '#3182ce',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          minWidth: '80px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#2c5282'}
                        onMouseOut={(e) => e.target.style.background = '#3182ce'}
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleViewEvent(event)}
                        style={{
                          background: '#38a169',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          minWidth: '80px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#2f855a'}
                        onMouseOut={(e) => e.target.style.background = '#38a169'}
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <div style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: '#2d3748',
                  marginBottom: '0.5rem'
                }}>No Events Scheduled</h3>
                <p style={{
                  color: '#718096',
                  fontSize: '1.1rem',
                  marginBottom: '2rem'
                }}>
                  Start organizing events at your properties to increase bookings and revenue.
                </p>
                <button 
                  onClick={() => setShowCreateEventModal(true)}
                  style={{
                    background: '#38a169',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem'
                  }}
                >
                  Organize Your First Event
                </button>
              </div>
            )}
          </div>
        )}

        {/* Properties Tab - EMPTY STATE */}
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

            {/* Empty State */}
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏢</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>No Properties Added</h3>
              <p style={{
                color: '#718096',
                fontSize: '1.1rem',
                marginBottom: '2rem'
              }}>
                Start by adding your first property to begin receiving bookings and managing events.
              </p>
              <button
                onClick={() => navigate('/owner/add-property')}
                style={{
                  background: '#38a169',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem'
                }}
              >
                Add Your First Property
              </button>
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

        {/* NEW BOOKING REQUESTS TAB - WITH APPROVE/REJECT FUNCTIONALITY */}
        {activeTab === 'booking-requests' && (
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
              }}>Property Booking Requests</h3>
              <div style={{
                background: '#f0fdf4',
                color: '#166534',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                border: '1px solid #bbf7d0'
              }}>
                📋 Review & Approve
              </div>
            </div>

            {/* Filter Tabs - ALL ZERO COUNTS */}
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '1.5rem',
              marginBottom: '2rem',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{
                display: 'flex',
                gap: '1rem',
                borderBottom: '1px solid #e5e7eb',
                paddingBottom: '1rem',
                flexWrap: 'wrap'
              }}>
                <button
                  onClick={() => setActiveFilter('all')}
                  style={{
                    background: activeFilter === 'all' ? '#38a169' : 'transparent',
                    color: activeFilter === 'all' ? 'white' : '#64748b',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  All Requests (0)
                </button>
                <button
                  onClick={() => setActiveFilter('pending')}
                  style={{
                    background: activeFilter === 'pending' ? '#38a169' : 'transparent',
                    color: activeFilter === 'pending' ? 'white' : '#64748b',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Pending (0)
                </button>
                <button
                  onClick={() => setActiveFilter('approved')}
                  style={{
                    background: activeFilter === 'approved' ? '#38a169' : 'transparent',
                    color: activeFilter === 'approved' ? 'white' : '#64748b',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Approved (0)
                </button>
                <button
                  onClick={() => setActiveFilter('rejected')}
                  style={{
                    background: activeFilter === 'rejected' ? '#38a169' : 'transparent',
                    color: activeFilter === 'rejected' ? 'white' : '#64748b',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Rejected (0)
                </button>
              </div>
            </div>

            {/* ALWAYS SHOWS EMPTY STATE SINCE bookingRequests = [] */}
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '4rem 2rem',
              textAlign: 'center',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#374151',
                margin: '0 0 0.5rem 0'
              }}>No Booking Requests</h3>
              <p style={{
                color: '#6b7280',
                margin: '0 0 2rem 0',
                fontSize: '1.1rem',
                maxWidth: '500px',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}>
                No booking requests have been received yet. Agencies will request to book your properties for events, and they will appear here for your review.
              </p>
              
              {/* Information Cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                maxWidth: '800px',
                margin: '2rem auto',
                textAlign: 'left'
              }}>
                <div style={{
                  background: '#f0fdf4',
                  padding: '1.5rem',
                  borderRadius: '12px',
                  border: '1px solid #bbf7d0'
                }}>
                  <div style={{ 
                    fontSize: '2rem', 
                    marginBottom: '1rem',
                    textAlign: 'center'
                  }}>✅</div>
                  <h4 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#374151',
                    margin: '0 0 0.5rem 0',
                    textAlign: 'center'
                  }}>Approve Requests</h4>
                  <p style={{
                    fontSize: '0.9rem',
                    color: '#64748b',
                    margin: '0',
                    textAlign: 'center'
                  }}>
                    Review and approve booking requests from verified agencies
                  </p>
                </div>

                <div style={{
                  background: '#fef2f2',
                  padding: '1.5rem',
                  borderRadius: '12px',
                  border: '1px solid #fecaca'
                }}>
                  <div style={{ 
                    fontSize: '2rem', 
                    marginBottom: '1rem',
                    textAlign: 'center'
                  }}>❌</div>
                  <h4 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#374151',
                    margin: '0 0 0.5rem 0',
                    textAlign: 'center'
                  }}>Reject if Needed</h4>
                  <p style={{
                    fontSize: '0.9rem',
                    color: '#64748b',
                    margin: '0',
                    textAlign: 'center'
                  }}>
                    Decline requests that don't meet your requirements
                  </p>
                </div>

                <div style={{
                  background: '#fffbeb',
                  padding: '1.5rem',
                  borderRadius: '12px',
                  border: '1px solid #fed7aa'
                }}>
                  <div style={{ 
                    fontSize: '2rem', 
                    marginBottom: '1rem',
                    textAlign: 'center'
                  }}>💰</div>
                  <h4 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#374151',
                    margin: '0 0 0.5rem 0',
                    textAlign: 'center'
                  }}>Earn Revenue</h4>
                  <p style={{
                    fontSize: '0.9rem',
                    color: '#64748b',
                    margin: '0',
                    textAlign: 'center'
                  }}>
                    Generate income from approved bookings at your venues
                  </p>
                </div>
              </div>

              {/* Status Info */}
              <div style={{
                marginTop: '3rem',
                padding: '1rem',
                background: '#f8fafc',
                borderRadius: '8px',
                border: '1px solid #e2e8f0'
              }}>
                <p style={{
                  fontSize: '0.9rem',
                  color: '#6b7280',
                  margin: '0',
                  fontStyle: 'italic'
                }}>
                  💡 <strong>Note:</strong> Once you add properties to your portfolio, agencies will be able to send booking requests for events. All requests will require your approval before confirmation.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ALL YOUR EXISTING MODALS REMAIN THE SAME */}
      {/* Create Offer Modal */}
      {showCreateOfferModal && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000',
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            width: '90%',
            maxWidth: '600px',
            maxHeight: '80vh',
            overflowY: 'auto',
            boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
          }}>
            <h3 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              textAlign: 'center',
              color: '#1e293b'
            }}>🎯 Create New Offer</h3>
            
            <form onSubmit={handleOfferSubmit}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Offer Title *</label>
                  <input
                    type="text"
                    value={offerData.title}
                    onChange={(e) => setOfferData({...offerData, title: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    placeholder="e.g., Wedding Season Special"
                  />
                </div>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Discount *</label>
                  <select
                    value={offerData.discount}
                    onChange={(e) => setOfferData({...offerData, discount: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  >
                    <option value="">Select discount</option>
                    <option value="10% Off">10% Off</option>
                    <option value="15% Off">15% Off</option>
                    <option value="20% Off">20% Off</option>
                    <option value="25% Off">25% Off</option>
                    <option value="30% Off">30% Off</option>
                    <option value="Flat ₹5,000 Off">Flat ₹5,000 Off</option>
                    <option value="Flat ₹10,000 Off">Flat ₹10,000 Off</option>
                  </select>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Valid From *</label>
                  <input
                    type="date"
                    value={offerData.validFrom}
                    onChange={(e) => setOfferData({...offerData, validFrom: e.target.value})}
                    required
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
                  }}>Valid Till *</label>
                  <input
                    type="date"
                    value={offerData.validTill}
                    onChange={(e) => setOfferData({...offerData, validTill: e.target.value})}
                    required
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

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>Offer Description</label>
                <textarea
                  value={offerData.description}
                  onChange={(e) => setOfferData({...offerData, description: e.target.value})}
                  rows="4"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    resize: 'vertical'
                  }}
                  placeholder="Describe your offer in detail..."
                />
              </div>

              <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'flex-end'
              }}>
                <button
                  type="button"
                  onClick={() => setShowCreateOfferModal(false)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: '#38a169',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Create Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Offer Modal */}
      {showEditOfferModal && selectedOffer && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000',
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            width: '90%',
            maxWidth: '600px',
            maxHeight: '80vh',
            overflowY: 'auto',
            boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
          }}>
            <h3 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              textAlign: 'center',
              color: '#1e293b'
            }}>✏️ Edit Offer</h3>
            
            <form onSubmit={handleUpdateOffer}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Offer Title *</label>
                  <input
                    type="text"
                    value={offerData.title}
                    onChange={(e) => setOfferData({...offerData, title: e.target.value})}
                    required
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
                  }}>Discount *</label>
                  <select
                    value={offerData.discount}
                    onChange={(e) => setOfferData({...offerData, discount: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  >
                    <option value="">Select discount</option>
                    <option value="10% Off">10% Off</option>
                    <option value="15% Off">15% Off</option>
                    <option value="20% Off">20% Off</option>
                    <option value="25% Off">25% Off</option>
                    <option value="30% Off">30% Off</option>
                    <option value="Flat ₹5,000 Off">Flat ₹5,000 Off</option>
                    <option value="Flat ₹10,000 Off">Flat ₹10,000 Off</option>
                  </select>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Valid From *</label>
                  <input
                    type="date"
                    value={offerData.validFrom}
                    onChange={(e) => setOfferData({...offerData, validFrom: e.target.value})}
                    required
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
                  }}>Valid Till *</label>
                  <input
                    type="date"
                    value={offerData.validTill}
                    onChange={(e) => setOfferData({...offerData, validTill: e.target.value})}
                    required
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

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>Offer Description</label>
                <textarea
                  value={offerData.description}
                  onChange={(e) => setOfferData({...offerData, description: e.target.value})}
                  rows="4"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'flex-end'
              }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditOfferModal(false);
                    setSelectedOffer(null);
                  }}
                  style={{
                    padding: '0.75rem 1.5rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: '#3182ce',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Update Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Event Modal */}
      {showCreateEventModal && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000',
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            width: '90%',
            maxWidth: '600px',
            maxHeight: '80vh',
            overflowY: 'auto',
            boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
          }}>
            <h3 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              textAlign: 'center',
              color: '#1e293b'
            }}>🎉 Create New Event</h3>
            
            <form onSubmit={handleEventSubmit}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>Event Title *</label>
                <input
                  type="text"
                  value={eventData.title}
                  onChange={(e) => setEventData({...eventData, title: e.target.value})}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  placeholder="e.g., New Year Celebration 2026"
                />
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Event Date *</label>
                  <input
                    type="date"
                    value={eventData.date}
                    onChange={(e) => setEventData({...eventData, date: e.target.value})}
                    required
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
                  }}>Event Time *</label>
                  <input
                    type="time"
                    value={eventData.time}
                    onChange={(e) => setEventData({...eventData, time: e.target.value})}
                    required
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

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Venue *</label>
                  <select
                    value={eventData.venue}
                    onChange={(e) => setEventData({...eventData, venue: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  >
                    <option value="">Select venue</option>
                    <option value="Grand Palace Hall">Grand Palace Hall</option>
                    <option value="Royal Gardens">Royal Gardens</option>
                    <option value="City Convention Center">City Convention Center</option>
                  </select>
                </div>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Expected Guests *</label>
                  <input
                    type="number"
                    value={eventData.expectedGuests}
                    onChange={(e) => setEventData({...eventData, expectedGuests: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    placeholder="Number of guests"
                  />
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Event Type *</label>
                  <select
                    value={eventData.eventType}
                    onChange={(e) => setEventData({...eventData, eventType: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  >
                    <option value="">Select event type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Birthday Party">Birthday Party</option>
                    <option value="Cultural Event">Cultural Event</option>
                    <option value="Conference">Conference</option>
                    <option value="Festival">Festival</option>
                  </select>
                </div>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Ticket Price (₹)</label>
                  <input
                    type="number"
                    value={eventData.ticketPrice}
                    onChange={(e) => setEventData({...eventData, ticketPrice: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    placeholder="0 for free event"
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>Event Description</label>
                <textarea
                  value={eventData.description}
                  onChange={(e) => setEventData({...eventData, description: e.target.value})}
                  rows="4"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    resize: 'vertical'
                  }}
                  placeholder="Describe your event..."
                />
              </div>

              <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'flex-end'
              }}>
                <button
                  type="button"
                  onClick={() => setShowCreateEventModal(false)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: '#38a169',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Create Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Event Modal */}
      {showEditEventModal && selectedEvent && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000',
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            width: '90%',
            maxWidth: '600px',
            maxHeight: '80vh',
            overflowY: 'auto',
            boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
          }}>
            <h3 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              textAlign: 'center',
              color: '#1e293b'
            }}>✏️ Edit Event</h3>
            
            <form onSubmit={handleUpdateEvent}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>Event Title *</label>
                <input
                  type="text"
                  value={eventData.title}
                  onChange={(e) => setEventData({...eventData, title: e.target.value})}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Event Date *</label>
                  <input
                    type="date"
                    value={eventData.date}
                    onChange={(e) => setEventData({...eventData, date: e.target.value})}
                    required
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
                  }}>Event Time *</label>
                  <input
                    type="time"
                    value={eventData.time}
                    onChange={(e) => setEventData({...eventData, time: e.target.value})}
                    required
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

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Venue *</label>
                  <select
                    value={eventData.venue}
                    onChange={(e) => setEventData({...eventData, venue: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  >
                    <option value="">Select venue</option>
                    <option value="Grand Palace Hall">Grand Palace Hall</option>
                    <option value="Royal Gardens">Royal Gardens</option>
                    <option value="City Convention Center">City Convention Center</option>
                  </select>
                </div>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Expected Guests *</label>
                  <input
                    type="number"
                    value={eventData.expectedGuests}
                    onChange={(e) => setEventData({...eventData, expectedGuests: e.target.value})}
                    required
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

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Event Type *</label>
                  <select
                    value={eventData.eventType}
                    onChange={(e) => setEventData({...eventData, eventType: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  >
                    <option value="">Select event type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Birthday Party">Birthday Party</option>
                    <option value="Cultural Event">Cultural Event</option>
                    <option value="Conference">Conference</option>
                    <option value="Festival">Festival</option>
                  </select>
                </div>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Ticket Price (₹)</label>
                  <input
                    type="number"
                    value={eventData.ticketPrice}
                    onChange={(e) => setEventData({...eventData, ticketPrice: e.target.value})}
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

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>Event Description</label>
                <textarea
                  value={eventData.description}
                  onChange={(e) => setEventData({...eventData, description: e.target.value})}
                  rows="4"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'flex-end'
              }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditEventModal(false);
                    setSelectedEvent(null);
                  }}
                  style={{
                    padding: '0.75rem 1.5rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: '#3182ce',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Update Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
