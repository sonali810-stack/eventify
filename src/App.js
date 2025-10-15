// src/App.js (UPDATED - Modern Landing Page as Home)
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginRegisterPage from './pages/LoginRegisterPage';
import LandingPage from './pages/LandingPage'; // Make sure this imports the NEW modern landing page
// In App.js, add this route:
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';

import AuthPage from './pages/AuthPage';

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
          {/* MAIN ROUTE - Changed to Modern Landing Page */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          <Route path="/auth" element={<AuthPage />} />
          
          
          {/* Alternative routes for login/register */}
          <Route path="/login" element={<LoginRegisterPage />} />
          <Route path="/register" element={<LoginRegisterPage />} />
          <Route path="/old-landing" element={<LoginRegisterPage />} />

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
