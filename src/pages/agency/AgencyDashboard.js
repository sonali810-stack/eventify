// src/pages/agency/AgencyDashboard.js (OPTIMIZED VERSION)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Import Components
import DashboardSidebar from './components/DashboardSidebar';
import DashboardHeader from './components/DashboardHeader';
import LoadingScreen from './components/LoadingScreen';
import BrowseProperties from './components/BrowseProperties';
import EventRequests from './components/EventRequests';
import MyProperties from './components/MyProperties';
import Earnings from './components/Earnings';
import Profile from './components/Profile';

// Import Modals
import PropertyDetailsModal from './modals/PropertyDetailsModal';
import MyPropertyDetailsModal from './modals/MyPropertyDetailsModal';

// Import Helpers
import {
  checkAuthentication,
  getDummyProperties,
  getInitialEventRequests
} from './utils/dashboardHelpers';

// Import Styles
import './AgencyDashboard.css';

const AgencyDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('browse-properties');
  const [agencyData, setAgencyData] = useState(null);
  const [showPropertyDetailsModal, setShowPropertyDetailsModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showMyPropertyDetailsModal, setShowMyPropertyDetailsModal] = useState(false);

  // Get data from helpers
  const dummyProperties = getDummyProperties();
  const [eventRequests, setEventRequests] = useState(getInitialEventRequests());

  // Check authentication
  useEffect(() => {
    const performAuthCheck = () => {
      const { isAuthenticated: authStatus, agencyData: userData } = checkAuthentication();

      if (authStatus) {
        setIsAuthenticated(true);
        setAgencyData(userData);
      } else {
        navigate('/auth');
      }
      setIsLoading(false);
    };

    performAuthCheck();
  }, [navigate]);

  // Property handlers
  const handleBrowseProperty = (property) => {
    setSelectedProperty(property);
    setShowPropertyDetailsModal(true);
  };

  const handleViewMyPropertyDetails = (property) => {
    setSelectedProperty(property);
    setShowMyPropertyDetailsModal(true);
  };

  // Event request handlers
  const handleApproveRequest = (requestId) => {
    setEventRequests(prevRequests =>
      prevRequests.map(request =>
        request.id === requestId
          ? { ...request, status: 'Approved' }
          : request
      )
    );
    alert('Event request approved successfully!');
  };

  const handleRejectRequest = (requestId) => {
    if (window.confirm('Are you sure you want to reject this event request?')) {
      setEventRequests(prevRequests =>
        prevRequests.map(request =>
          request.id === requestId
            ? { ...request, status: 'Rejected' }
            : request
        )
      );
      alert('Event request rejected!');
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
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      color: '#1f2937',
      display: 'flex'
    }}>
      {/* Sidebar */}
      <DashboardSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        agencyData={agencyData}
        dummyProperties={dummyProperties}
        eventRequests={eventRequests}
        navigate={navigate}
      />

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <DashboardHeader
          agencyData={agencyData}
          eventRequests={eventRequests}
        />

        {/* Dashboard Content */}
        <div style={{
          flex: 1,
          padding: '2rem',
          background: '#f8fafc',
          overflow: 'auto'
        }}>
          {/* Browse Properties Tab */}
          {activeTab === 'browse-properties' && (
            <BrowseProperties
              dummyProperties={dummyProperties}
              onSelectProperty={handleBrowseProperty}
            />
          )}

          {/* Event Requests Tab */}
          {activeTab === 'event-requests' && (
            <EventRequests
              eventRequests={eventRequests}
              onApproveRequest={handleApproveRequest}
              onRejectRequest={handleRejectRequest}
            />
          )}

          {/* My Properties Tab */}
          {activeTab === 'my-properties' && (
            <MyProperties
              dummyProperties={dummyProperties}
              onViewDetails={handleViewMyPropertyDetails}
            />
          )}

          {/* Earnings Tab */}
          {activeTab === 'earnings' && (
            <Earnings />
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <Profile agencyData={agencyData} />
          )}
        </div>

        {/* Property Details Modal (for Browse Properties) */}
        <PropertyDetailsModal
          isOpen={showPropertyDetailsModal}
          onClose={() => setShowPropertyDetailsModal(false)}
          selectedProperty={selectedProperty}
        />

        {/* My Property Details Modal */}
        <MyPropertyDetailsModal
          isOpen={showMyPropertyDetailsModal}
          onClose={() => setShowMyPropertyDetailsModal(false)}
          selectedProperty={selectedProperty}
        />
      </div>
    </div>
  );
};

export default AgencyDashboard;
