// src/App.js (Complete with all routes)
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginRegisterPage from './pages/LoginRegisterPage';

// Agency Pages
import AgencyRegisterPage from './pages/agency/AgencyRegisterPage';
import AgencyLoginPage from './pages/agency/AgencyLoginPage';
import AgencyDashboard from './pages/agency/AgencyDashboard';
import AgencyEventRequests from './pages/agency/AgencyEventRequests';

// Owner Pages
import OwnerRegisterPage from './pages/owner/OwnerRegisterPage';
import OwnerLoginPage from './pages/owner/OwnerLoginPage';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import OwnerEventRequests from './pages/owner/OwnerEventRequests';

// Manager Pages
import ManagerLoginPage from './pages/manager/ManagerLoginPage';
import ManagerDashboard from './pages/manager/ManagerDashboard';
import ManagerEventNotifications from './pages/manager/ManagerEventNotifications';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<LoginRegisterPage />} />
          <Route path="/login" element={<LoginRegisterPage />} />

          {/* Agency Routes */}
          <Route path="/agency/register" element={<AgencyRegisterPage />} />
          <Route path="/agency/login" element={<AgencyLoginPage />} />
          <Route path="/agency/dashboard" element={<AgencyDashboard />} />
          <Route path="/agency/event-requests" element={<AgencyEventRequests />} />

          {/* Owner Routes */}
          <Route path="/owner/register" element={<OwnerRegisterPage />} />
          <Route path="/owner/login" element={<OwnerLoginPage />} />
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/owner/booking-requests" element={<OwnerEventRequests />} />

          {/* Manager Routes */}
          <Route path="/manager/login" element={<ManagerLoginPage />} />
          <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          <Route path="/manager/events" element={<ManagerEventNotifications />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
