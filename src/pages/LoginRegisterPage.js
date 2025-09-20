// src/pages/LoginRegisterPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginRegisterPage = () => {
  const navigate = useNavigate();
  const [showUserTypeModal, setShowUserTypeModal] = useState(false);
  const [actionType, setActionType] = useState('');

  const handleGetStarted = (type) => {
    setActionType(type);
    setShowUserTypeModal(true);
  };

  const handleUserTypeSelection = (userType) => {
    setShowUserTypeModal(false);
    
    if (actionType === 'login') {
      if (userType === 'manager') {
        navigate('/manager/login');
      } else if (userType === 'owner') {
        navigate('/owner/login');
      }
    } else if (actionType === 'register') {
      if (userType === 'manager') {
        navigate('/manager/register');
      } else if (userType === 'owner') {
        navigate('/owner/register');
      }
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-10%',
        width: '120%',
        height: '200%',
        background: `
          radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, rgba(255,255,255,0.08) 0%, transparent 50%)
        `,
        zIndex: '0'
      }}></div>

      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '3rem',
        boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
        width: '90%',
        maxWidth: '500px',
        textAlign: 'center',
        position: 'relative',
        zIndex: '1'
      }}>
        {/* Logo and Title */}
        <div style={{
          marginBottom: '2rem'
        }}>
          <div style={{
            fontSize: '3rem',
            marginBottom: '1rem'
          }}>🎉</div>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '0.5rem'
          }}>Eventify</h1>
          <p style={{
            color: '#64748b',
            fontSize: '1.1rem',
            lineHeight: '1.5'
          }}>Professional Event Management Platform</p>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <button
            onClick={() => handleGetStarted('login')}
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '1.1rem',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 30px rgba(59, 130, 246, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 20px rgba(59, 130, 246, 0.3)';
            }}
          >
            Login to Your Account
          </button>

          <button
            onClick={() => handleGetStarted('register')}
            style={{
              background: 'white',
              color: '#1e40af',
              border: '2px solid #3b82f6',
              padding: '1rem 2rem',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '1.1rem',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.background = '#f8fafc';
              e.target.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.background = 'white';
              e.target.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            }}
          >
            Create New Account
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1rem',
          paddingTop: '2rem',
          borderTop: '1px solid #e2e8f0'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#3b82f6'
            }}>500+</div>
            <div style={{
              fontSize: '0.8rem',
              color: '#64748b'
            }}>Venues</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#10b981'
            }}>100+</div>
            <div style={{
              fontSize: '0.8rem',
              color: '#64748b'
            }}>Managers</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#f59e0b'
            }}>50+</div>
            <div style={{
              fontSize: '0.8rem',
              color: '#64748b'
            }}>Cities</div>
          </div>
        </div>
      </div>

      {/* User Type Selection Modal */}
      {showUserTypeModal && (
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
            padding: '2.5rem',
            width: '90%',
            maxWidth: '450px',
            boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
          }}>
            <h3 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              textAlign: 'center',
              color: '#1e293b'
            }}>
              {actionType === 'login' ? 'Login as...' : 'Join as...'}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button
                onClick={() => handleUserTypeSelection('manager')}
                style={{
                  width: '100%',
                  padding: '1.5rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#8b5cf6';
                  e.target.style.background = '#faf5ff';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.background = 'white';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    fontSize: '2.5rem', 
                    marginRight: '1.5rem',
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>👥</div>
                  <div>
                    <h4 style={{ fontWeight: '700', color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>Manager</h4>
                    <p style={{ fontSize: '0.95rem', color: '#64748b', margin: '0' }}>Help property owners manage venues</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleUserTypeSelection('owner')}
                style={{
                  width: '100%',
                  padding: '1.5rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#10b981';
                  e.target.style.background = '#f0fdf4';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.background = 'white';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    fontSize: '2.5rem', 
                    marginRight: '1.5rem',
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>🏢</div>
                  <div>
                    <h4 style={{ fontWeight: '700', color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>Property Owner</h4>
                    <p style={{ fontSize: '0.95rem', color: '#64748b', margin: '0' }}>List and manage your venues</p>
                  </div>
                </div>
              </button>
            </div>
            
            <button
              onClick={() => setShowUserTypeModal(false)}
              style={{
                width: '100%',
                marginTop: '1.5rem',
                padding: '1rem',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                background: '#f8fafc',
                cursor: 'pointer',
                color: '#64748b',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.background = '#f1f5f9'}
              onMouseOut={(e) => e.target.style.background = '#f8fafc'}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginRegisterPage;
