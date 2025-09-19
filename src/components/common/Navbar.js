import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Calendar, Menu, X, User, LogOut, Building2, Home } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // Don't show navbar on agent/owner pages
  const isAgentPage = location.pathname.startsWith('/agent');
  const isOwnerPage = location.pathname.startsWith('/owner');

  if (isAgentPage || isOwnerPage) {
    return null;
  }

  const handleLogout = () => {
    logout();
    setShowUserDropdown(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 2rem'
      }}>
        {/* Logo */}
        <Link 
          to="/" 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'white',
            textDecoration: 'none',
            fontSize: '1.5rem',
            fontWeight: 'bold'
          }}
          onClick={closeMenu}
        >
          <Calendar size={32} />
          Eventify
        </Link>

        {/* Desktop Navigation */}
        <div style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '2rem'
        }}>
          {/* Main Navigation Links */}
          <div style={{ display: 'flex', gap: '2rem' }}>
            <Link 
              to="/" 
              style={{
                color: location.pathname === '/' ? '#fbbf24' : 'white',
                textDecoration: 'none',
                fontWeight: location.pathname === '/' ? '600' : '400',
                transition: 'color 0.3s ease'
              }}
            >
              Home
            </Link>
            
            <Link 
              to="/venues" 
              style={{
                color: location.pathname === '/venues' ? '#fbbf24' : 'white',
                textDecoration: 'none',
                fontWeight: location.pathname === '/venues' ? '600' : '400',
                transition: 'color 0.3s ease'
              }}
            >
              Browse Venues
            </Link>

            {/* Agent Portal Link */}
            <Link 
              to="/agent/login" 
              style={{
                color: 'rgba(255,255,255,0.9)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.95rem',
                transition: 'color 0.3s ease'
              }}
            >
              <Building2 size={18} />
              Agent Portal
            </Link>

            {/* Owner Portal Link */}
            <Link 
              to="/owner/login" 
              style={{
                color: 'rgba(255,255,255,0.9)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.95rem',
                transition: 'color 0.3s ease'
              }}
            >
              <Home size={18} />
              Owner Portal
            </Link>
          </div>

          {/* User Section */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '0.5rem',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <User size={18} />
                {user.name}
              </button>

              {showUserDropdown && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '0.5rem',
                  background: 'white',
                  borderRadius: '0.5rem',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                  minWidth: '200px',
                  overflow: 'hidden',
                  zIndex: 1001
                }}>
                  <Link
                    to="/dashboard"
                    onClick={() => setShowUserDropdown(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      color: '#374151',
                      textDecoration: 'none'
                    }}
                  >
                    <User size={16} />
                    My Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      width: '100%',
                      border: 'none',
                      background: 'transparent',
                      color: '#dc2626',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link 
                to="/login" 
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.25rem'
                }}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.25rem',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '0.25rem',
              color: 'white',
              padding: '0.5rem',
              cursor: 'pointer'
            }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          borderTop: '1px solid rgba(255,255,255,0.2)',
          padding: '1rem 2rem'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link to="/" onClick={closeMenu} style={{ color: 'white', textDecoration: 'none' }}>
              Home
            </Link>
            <Link to="/venues" onClick={closeMenu} style={{ color: 'white', textDecoration: 'none' }}>
              Browse Venues
            </Link>
            <Link to="/agent/login" onClick={closeMenu} style={{ color: 'white', textDecoration: 'none' }}>
              Agent Portal
            </Link>
            <Link to="/owner/login" onClick={closeMenu} style={{ color: 'white', textDecoration: 'none' }}>
              Owner Portal
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
