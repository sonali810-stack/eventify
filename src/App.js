// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// User Pages
import VenueSearchPage from './pages/user/VenueSearchPage';
import VenueDetailsPage from './pages/user/VenueDetailsPage';
import UserDashboard from './pages/user/UserDashboard';
import BookingPage from './pages/user/BookingPage';
import PaymentPage from './pages/user/PaymentPage';
import BookingConfirmationPage from './pages/user/BookingConfirmationPage';

// Agent Pages
import AgentLoginPage from './pages/manager/AgentLoginPage';
import AgentRegisterPage from './pages/manager/AgentRegisterPage';
import AgentDashboard from './pages/manager/AgentDashboard';
import AddVenuePage from './pages/manager/AddVenuePage';
import BookingManagement from './pages/manager/BookingManagement';

// Owner Pages
import OwnerLoginPage from './pages/owner/OwnerLoginPage';
import OwnerRegisterPage from './pages/owner/OwnerRegisterPage';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import AddPropertyPage from './pages/owner/AddPropertyPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Main Routes */}
            <Route path="/" element={<HomePage />} />
            
            {/* Customer Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Customer Routes */}
            <Route path="/venues" element={<VenueSearchPage />} />
            <Route path="/venue/:id" element={<VenueDetailsPage />} />
            <Route path="/user/dashboard" element={<UserDashboard />} />
            <Route path="/booking/:venueId" element={<BookingPage />} />
            <Route path="/booking/payment" element={<PaymentPage />} />
            <Route path="/booking/confirmation" element={<BookingConfirmationPage />} />
            
            {/* Agent Routes */}
            <Route path="/agent/login" element={<AgentLoginPage />} />
            <Route path="/agent/register" element={<AgentRegisterPage />} />
            <Route path="/agent/dashboard" element={<AgentDashboard />} />
            <Route path="/agent/add-venue" element={<AddVenuePage />} />
            <Route path="/agent/bookings" element={<BookingManagement />} />
            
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
    </AuthProvider>
  );
}

export default App;
