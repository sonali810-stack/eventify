// src/pages/admin/AdminDashboard.js (OPTIMIZED VERSION)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Import Components
import DashboardSidebar from './components/DashboardSidebar';
import DashboardHeader from './components/DashboardHeader';
import LoadingScreen from './components/LoadingScreen';
import Overview from './components/Overview';
import Users from './components/Users';
import Venues from './components/Venues';
import Settings from './components/Settings';

// Import Modals
import VenueDetailsModal from './modals/VenueDetailsModal';

// Import Helpers
import {
  checkAuthentication,
  getStats,
  getUserData,
  getVenueData
} from './utils/dashboardHelpers';

// Import Styles
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Settings state
  const [platformName, setPlatformName] = useState('Eventify');
  const [contactEmail, setContactEmail] = useState('admin@eventify.com');

  // Venue details modal state
  const [showVenueDetailsModal, setShowVenueDetailsModal] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(null);

  // Get data from helpers
  const stats = getStats();
  const userData = getUserData();
  const venueData = getVenueData();

  // Check authentication
  useEffect(() => {
    const performAuthCheck = () => {
      const { isAuthenticated: authStatus } = checkAuthentication();

      if (authStatus) {
        setIsAuthenticated(true);
      } else {
        navigate('/admin/login');
      }
      setIsLoading(false);
    };

    performAuthCheck();
  }, [navigate]);

  // Handler for viewing venue details
  const handleViewVenueDetails = (venue) => {
    setSelectedVenue(venue);
    setShowVenueDetailsModal(true);
  };

  // Handler for saving settings
  const handleSaveSettings = () => {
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
        userData={userData}
        venueData={venueData}
        navigate={navigate}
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
            <Overview stats={stats} />
          )}

          {activeTab === 'users' && (
            <Users userData={userData} />
          )}

          {activeTab === 'venues' && (
            <Venues
              venueData={venueData}
              onViewVenueDetails={handleViewVenueDetails}
            />
          )}

          {activeTab === 'settings' && (
            <Settings
              platformName={platformName}
              setPlatformName={setPlatformName}
              contactEmail={contactEmail}
              setContactEmail={setContactEmail}
              onSaveSettings={handleSaveSettings}
              onResetSettings={handleResetSettings}
            />
          )}
        </div>
      </div>

      {/* Modals */}
      {showVenueDetailsModal && (
        <VenueDetailsModal
          isOpen={showVenueDetailsModal}
          selectedVenue={selectedVenue}
          onClose={() => setShowVenueDetailsModal(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;