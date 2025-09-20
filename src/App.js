// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import LoginRegisterPage from './pages/LoginRegisterPage';

// Manager Pages (formerly Agent)
import ManagerLoginPage from './pages/manager/ManagerLoginPage';
import ManagerRegisterPage from './pages/manager/ManagerRegisterPage';
import ManagerDashboard from './pages/manager/ManagerDashboard';
import AddVenuePage from './pages/manager/AddVenuePage';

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
          
          {/* Manager Routes (formerly Agent) */}
          <Route path="/manager/login" element={<ManagerLoginPage />} />
          <Route path="/manager/register" element={<ManagerRegisterPage />} />
          <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          <Route path="/manager/add-venue" element={<AddVenuePage />} />
          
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
