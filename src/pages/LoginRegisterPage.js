// src/pages/LoginRegisterPage.js (Updated - Professional, Manager login only, no status text)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginRegisterPage = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);

  const userTypes = [
    {
      id: 'agency',
      title: 'Management Agency',
      icon: '🏢',
      description: 'Browse properties, choose commission, manage events',
      canRegister: true,
      canLogin: true,
      registerPath: '/agency/register',
      loginPath: '/agency/login',
      color: '#a855f7'
    },
    {
      id: 'owner',
      title: 'Property Owner',
      icon: '🏠', 
      description: 'List properties, assign agencies, create managers',
      canRegister: true,
      canLogin: true,
      registerPath: '/owner/register',
      loginPath: '/owner/login',
      color: '#10b981'
    },
    {
      id: 'manager',
      title: 'Manager',
      icon: '👨‍💼',
      description: 'Assigned by property owners to manage venues',
      canRegister: false,
      canLogin: true,
      registerPath: null,
      loginPath: '/manager/login',
      color: '#3b82f6'
    }
  ];

  const handleRoleSelection = (userType) => {
    setSelectedRole(userType);
  };

  const handleRegister = () => {
    if (selectedRole && selectedRole.canRegister) {
      navigate(selectedRole.registerPath);
    }
  };

  const handleLogin = () => {
    if (selectedRole) {
      navigate(selectedRole.loginPath);
    }
  };

  if (selectedRole) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
          padding: '3rem',
          width: '100%',
          maxWidth: '500px',
          textAlign: 'center'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '16px',
            background: `linear-gradient(135deg, ${selectedRole.color}, ${selectedRole.color}dd)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            margin: '0 auto 2rem auto'
          }}>
            {selectedRole.icon}
          </div>

          <h2 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#1f2937',
            margin: '0 0 1rem 0'
          }}>Welcome, {selectedRole.title}!</h2>

          <p style={{
            color: '#6b7280',
            fontSize: '1.1rem',
            margin: '0 0 3rem 0'
          }}>{selectedRole.description}</p>

          <div style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {selectedRole.canRegister && (
              <button
                onClick={handleRegister}
                style={{
                  flex: 1,
                  background: selectedRole.color,
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.opacity = '0.9';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.opacity = '1';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Register
              </button>
            )}

            <button
              onClick={handleLogin}
              style={{
                flex: 1,
                background: selectedRole.canRegister ? 'transparent' : selectedRole.color,
                color: selectedRole.canRegister ? selectedRole.color : 'white',
                border: `2px solid ${selectedRole.color}`,
                padding: '1rem 2rem',
                borderRadius: '12px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                if (selectedRole.canRegister) {
                  e.target.style.background = selectedRole.color;
                  e.target.style.color = 'white';
                } else {
                  e.target.style.opacity = '0.9';
                }
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                if (selectedRole.canRegister) {
                  e.target.style.background = 'transparent';
                  e.target.style.color = selectedRole.color;
                } else {
                  e.target.style.opacity = '1';
                }
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Login
            </button>
          </div>

          {!selectedRole.canRegister && (
            <div style={{
              background: '#f3f4f6',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '1rem',
              marginBottom: '2rem',
              fontSize: '0.9rem',
              color: '#6b7280'
            }}>
              💡 Manager accounts are created by Property Owners
            </div>
          )}

          <button
            onClick={() => setSelectedRole(null)}
            style={{
              background: 'transparent',
              color: '#6b7280',
              border: 'none',
              fontSize: '1rem',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.background = '#f3f4f6';
              e.target.style.color = '#374151';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#6b7280';
            }}
          >
            ← Back to Role Selection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
        padding: '3rem',
        width: '100%',
        maxWidth: '600px',
        position: 'relative'
      }}>
        {/* Close button */}
        <button
          onClick={() => navigate('/')}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: '#9ca3af',
            transition: 'color 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.color = '#374151'}
          onMouseOut={(e) => e.target.style.color = '#9ca3af'}
        >
          ✕
        </button>

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#1f2937',
            margin: '0 0 1rem 0'
          }}>Join as...</h2>
          <p style={{
            color: '#6b7280',
            fontSize: '1.1rem',
            margin: '0'
          }}>Choose your role to get started with Eventify</p>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          {userTypes.map((type) => (
            <div
              key={type.id}
              onClick={() => handleRoleSelection(type)}
              style={{
                padding: '1.5rem',
                border: '2px solid #e5e7eb',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: 'white'
              }}
              onMouseOver={(e) => {
                e.target.style.borderColor = type.color;
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
              }}
              onMouseOut={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: `linear-gradient(135deg, ${type.color}, ${type.color}dd)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.8rem'
                }}>
                  {type.icon}
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontSize: '1.4rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0 0 0.5rem 0'
                  }}>{type.title}</h3>
                  <p style={{
                    color: '#6b7280',
                    margin: '0',
                    fontSize: '1rem',
                    lineHeight: '1.5'
                  }}>{type.description}</p>
                </div>

                {/* Arrow indicator */}
                <div style={{
                  color: '#9ca3af',
                  fontSize: '1.5rem',
                  transition: 'all 0.3s ease'
                }}>
                  →
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '2rem',
          textAlign: 'center'
        }}>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'transparent',
              color: '#6b7280',
              border: 'none',
              fontSize: '1rem',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.background = '#f3f4f6';
              e.target.style.color = '#374151';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#6b7280';
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginRegisterPage;
