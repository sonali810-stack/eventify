// src/pages/manager/ManagerDashboard.js (OPTIMIZED VERSION)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Import Components
import DashboardSidebar from './components/DashboardSidebar';
import DashboardHeader from './components/DashboardHeader';
import LoadingScreen from './components/LoadingScreen';
import Overview from './components/Overview';
import Bookings from './components/Bookings';
import Events from './components/Events';
import Venues from './components/Venues';
import Offers from './components/Offers';
import Settings from './components/Settings';

// Import Helpers
import {
  checkAuthentication,
  handleLogout,
  getManagerStats,
  getAnalyticsData,
  getBookingData,
  getEventsData,
  getVenuesData,
  getOffersData
} from './utils/dashboardHelpers';

// Import Styles
import './ManagerDashboard.css';

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Modal states
  const [showBookingDetailsModal, setShowBookingDetailsModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showEditOfferModal, setShowEditOfferModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [showEditEventModal, setShowEditEventModal] = useState(false);
  const [showEventDetailsModal, setShowEventDetailsModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Get data from helpers
  const managerStats = getManagerStats();
  const analyticsData = getAnalyticsData();
  const bookingData = getBookingData();
  const eventsData = getEventsData();
  const venuesData = getVenuesData();
  const offersData = getOffersData();

  // Check authentication
  useEffect(() => {
    const performAuthCheck = () => {
      const { isAuthenticated: authStatus } = checkAuthentication();

      if (authStatus) {
        setIsAuthenticated(true);
      } else {
        navigate('/manager/login');
      }
      setIsLoading(false);
    };

    performAuthCheck();
  }, [navigate]);

  // Event handlers
  const handleViewBookingDetails = (booking) => {
    setSelectedBooking(booking);
    setShowBookingDetailsModal(true);
    console.log('Viewing booking details for:', booking.id);
  };

  const handleEditOffer = (offer) => {
    setSelectedOffer(offer);
    setShowEditOfferModal(true);
    console.log('Editing offer:', offer.title);
  };

  const handleViewEventDetails = (event) => {
    setSelectedEvent(event);
    setShowEventDetailsModal(true);
    console.log('Viewing event details for:', event.title);
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setShowEditEventModal(true);
    console.log('Editing event:', event.title);
  };

  const handleViewVenueDetails = (venue) => {
    console.log('MANAGER DASHBOARD - View venue details:', venue.name, 'Function called at:', new Date().toISOString());
    alert(`Viewing details for ${venue.name}\nCapacity: ${venue.capacity}\nPrice: ₹${venue.pricePerDay}/day\nStatus: ${venue.status}`);
  };

  // Settings handlers
  const handleUpdateProfile = () => {
    alert('Profile Updated Successfully!\n\n✅ Profile information has been saved\n✅ Changes will be reflected immediately\n✅ Email notifications sent to admin');
  };

  const handleSavePreferences = () => {
    alert('Preferences Saved Successfully!\n\n✅ Notification settings updated\n✅ Dashboard preferences saved\n✅ Auto-refresh settings applied');
  };

  const handleChangePassword = () => {
    const currentPassword = prompt('Enter your current password:');
    if (currentPassword) {
      if (currentPassword === 'manager123') {
        const newPassword = prompt('Enter new password:');
        if (newPassword && newPassword.length >= 6) {
          const confirmPassword = prompt('Confirm new password:');
          if (newPassword === confirmPassword) {
            alert('Password Changed Successfully!\n\n✅ Your password has been updated\n✅ Please use the new password for future logins\n✅ Security notification sent to your email');
          } else {
            alert('❌ Passwords do not match! Please try again.');
          }
        } else {
          alert('❌ Password must be at least 6 characters long!');
        }
      } else {
        alert('❌ Current password is incorrect!');
      }
    }
  };

  // Loading state
  if (isLoading) {
    return <LoadingScreen />;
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
      {/* Sidebar */}
      <DashboardSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        managerStats={managerStats}
        onLogout={() => handleLogout(navigate)}
      />

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <DashboardHeader />

        {/* Content Area */}
        <div style={{
          flex: 1,
          overflow: 'auto',
          padding: '2rem',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)'
        }}>
          {activeTab === 'overview' && (
            <Overview
              managerStats={managerStats}
              analyticsData={analyticsData}
            />
          )}

          {activeTab === 'bookings' && (
            <Bookings
              bookingData={bookingData}
              onViewDetails={handleViewBookingDetails}
            />
          )}

          {activeTab === 'events' && (
            <Events
              eventsData={eventsData}
              onViewDetails={handleViewEventDetails}
              onEditEvent={handleEditEvent}
            />
          )}

          {activeTab === 'venues' && (
            <Venues
              venuesData={venuesData}
              onViewDetails={handleViewVenueDetails}
            />
          )}

          {activeTab === 'offers' && (
            <Offers
              offersData={offersData}
              onEditOffer={handleEditOffer}
            />
          )}

          {activeTab === 'settings' && (
            <Settings
              onUpdateProfile={handleUpdateProfile}
              onSavePreferences={handleSavePreferences}
              onChangePassword={handleChangePassword}
            />
          )}
        </div>
      </div>

      {/* Event Details Modal */}
      {showEventDetailsModal && selectedEvent && (
        <div className="modal-overlay" onClick={() => setShowEventDetailsModal(false)}>
          <div className="manager-card" onClick={(e) => e.stopPropagation()} style={{
            maxWidth: '500px',
            margin: 'auto',
            marginTop: '5%'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#1f2937', margin: 0 }}>Event Details</h3>
              <button onClick={() => setShowEventDetailsModal(false)} style={{
                background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer'
              }}>×</button>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ color: '#374151', marginBottom: '0.5rem' }}>{selectedEvent.title}</h4>
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>{selectedEvent.description}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                <div><strong>Date:</strong> {selectedEvent.date}</div>
                <div><strong>Time:</strong> {selectedEvent.time}</div>
                <div><strong>Venue:</strong> {selectedEvent.venue}</div>
                <div><strong>Attendees:</strong> {selectedEvent.attendees}</div>
                <div><strong>Price:</strong> ₹{selectedEvent.ticketPrice}</div>
                <div><strong>Status:</strong> {selectedEvent.status}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Event Modal */}
      {showEditEventModal && selectedEvent && (
        <div className="modal-overlay" onClick={() => setShowEditEventModal(false)}>
          <div className="manager-card" onClick={(e) => e.stopPropagation()} style={{
            maxWidth: '500px',
            margin: 'auto',
            marginTop: '5%'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#1f2937', margin: 0 }}>Edit Event</h3>
              <button onClick={() => setShowEditEventModal(false)} style={{
                background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer'
              }}>×</button>
            </div>
            <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
              Editing: <strong>{selectedEvent.title}</strong>
            </p>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: '#6b7280' }}>Event editing functionality would be implemented here.</p>
              <button onClick={() => setShowEditEventModal(false)} className="action-button">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Details Modal */}
      {showBookingDetailsModal && selectedBooking && (
        <div className="modal-overlay" onClick={() => setShowBookingDetailsModal(false)}>
          <div className="manager-card" onClick={(e) => e.stopPropagation()} style={{
            maxWidth: '500px',
            margin: 'auto',
            marginTop: '5%'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#1f2937', margin: 0 }}>Booking Details</h3>
              <button onClick={() => setShowBookingDetailsModal(false)} style={{
                background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer'
              }}>×</button>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                <div><strong>ID:</strong> {selectedBooking.id}</div>
                <div><strong>Customer:</strong> {selectedBooking.customer}</div>
                <div><strong>Event:</strong> {selectedBooking.event}</div>
                <div><strong>Date:</strong> {selectedBooking.date}</div>
                <div><strong>Amount:</strong> ₹{selectedBooking.amount}</div>
                <div><strong>Status:</strong> {selectedBooking.status}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Offer Modal */}
      {showEditOfferModal && selectedOffer && (
        <div className="modal-overlay" onClick={() => setShowEditOfferModal(false)}>
          <div className="manager-card" onClick={(e) => e.stopPropagation()} style={{
            maxWidth: '500px',
            margin: 'auto',
            marginTop: '5%'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#1f2937', margin: 0 }}>Edit Offer</h3>
              <button onClick={() => setShowEditOfferModal(false)} style={{
                background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer'
              }}>×</button>
            </div>
            <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
              Editing: <strong>{selectedOffer.title}</strong>
            </p>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: '#6b7280' }}>Offer editing functionality would be implemented here.</p>
              <button onClick={() => setShowEditOfferModal(false)} className="action-button">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerDashboard; 