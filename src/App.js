// src/App.js (Updated - Include Manager routes)
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import LoginRegisterPage from './pages/LoginRegisterPage';

// Agency Pages
import AgencyLoginPage from './pages/agency/AgencyLoginPage';
import AgencyRegisterPage from './pages/agency/AgencyRegisterPage';
import AgencyDashboard from './pages/agency/AgencyDashboard';

// Manager Pages (Login only - created by owners)
import ManagerLoginPage from './pages/manager/ManagerLoginPage';
import ManagerDashboard from './pages/manager/ManagerDashboard';

// Owner Pages
import OwnerLoginPage from './pages/owner/OwnerLoginPage';
import OwnerRegisterPage from './pages/owner/OwnerRegisterPage';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import AddPropertyPage from './pages/owner/AddPropertyPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Main Routes - Direct Login/Register */}
          <Route path="/" element={<LoginRegisterPage />} />
          
          {/* Agency Routes */}
          <Route path="/agency/login" element={<AgencyLoginPage />} />
          <Route path="/agency/register" element={<AgencyRegisterPage />} />
          <Route path="/agency/dashboard" element={<AgencyDashboard />} />
          
          {/* Manager Routes (Login only) */}
          <Route path="/manager/login" element={<ManagerLoginPage />} />
          <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          
          {/* Owner Routes */}
          <Route path="/owner/login" element={<OwnerLoginPage />} />
          <Route path="/owner/register" element={<OwnerRegisterPage />} />
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/owner/add-property" element={<AddPropertyPage />} />
          
          {/* Redirect unknown routes to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
