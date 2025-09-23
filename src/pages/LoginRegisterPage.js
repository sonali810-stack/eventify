// src/pages/LoginRegisterPage.js (Login/Register Priority + Better Fonts)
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
      color: '#2563eb',
      bgColor: '#eff6ff'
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
      color: '#059669',
      bgColor: '#ecfdf5'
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
      color: '#7c3aed',
      bgColor: '#faf5ff'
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
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          padding: '2.5rem',
          width: '100%',
          maxWidth: '450px',
          textAlign: 'center',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '0.5rem'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${selectedRole.color}, ${selectedRole.color}dd)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem'
              }}>🎉</div>
              <h1 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#0f172a',
                margin: '0',
                letterSpacing: '-0.025em',
                fontFamily: '"Poppins", sans-serif'
              }}>Eventify</h1>
            </div>
            <p style={{
              color: '#64748b',
              fontSize: '0.8rem',
              margin: '0',
              fontWeight: '500',
              letterSpacing: '0.05em',
              fontFamily: '"Inter", sans-serif'
            }}>PROFESSIONAL EVENT MANAGEMENT</p>
          </div>

          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '16px',
            background: `linear-gradient(135deg, ${selectedRole.color}, ${selectedRole.color}dd)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            margin: '0 auto 1.5rem auto',
            boxShadow: `0 10px 25px ${selectedRole.color}33`
          }}>
            {selectedRole.icon}
          </div>

          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#0f172a',
            margin: '0 0 0.5rem 0',
            fontFamily: '"Poppins", sans-serif'
          }}>Welcome</h2>

          <h3 style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            color: selectedRole.color,
            margin: '0 0 0.75rem 0',
            fontFamily: '"Inter", sans-serif'
          }}>{selectedRole.title}</h3>

          <p style={{
            color: '#64748b',
            fontSize: '0.95rem',
            margin: '0 0 2rem 0',
            lineHeight: '1.5',
            fontFamily: '"Inter", sans-serif'
          }}>{selectedRole.description}</p>

          <div style={{
            display: 'flex',
            gap: selectedRole.canRegister ? '1rem' : '0',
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
                  padding: '0.875rem 1.5rem',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: '"Poppins", sans-serif'
                }}
                onMouseOver={(e) => e.target.style.opacity = '0.9'}
                onMouseOut={(e) => e.target.style.opacity = '1'}
              >
                Create Account
              </button>
            )}

            <button
              onClick={handleLogin}
              style={{
                flex: 1,
                background: selectedRole.canRegister ? 'white' : selectedRole.color,
                color: selectedRole.canRegister ? selectedRole.color : 'white',
                border: `1px solid ${selectedRole.color}`,
                padding: '0.875rem 1.5rem',
                borderRadius: '10px',
                fontSize: '0.95rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: '"Poppins", sans-serif'
              }}
              onMouseOver={(e) => {
                if (selectedRole.canRegister) {
                  e.target.style.background = selectedRole.bgColor;
                } else {
                  e.target.style.opacity = '0.9';
                }
              }}
              onMouseOut={(e) => {
                if (selectedRole.canRegister) {
                  e.target.style.background = 'white';
                } else {
                  e.target.style.opacity = '1';
                }
              }}
            >
              Sign In
            </button>
          </div>

          {!selectedRole.canRegister && (
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '1rem',
              marginBottom: '1.5rem',
              fontSize: '0.85rem',
              color: '#64748b',
              textAlign: 'left',
              fontFamily: '"Inter", sans-serif'
            }}>
              <strong>Note:</strong> Manager accounts are created and assigned by Property Owners. 
              Contact your property owner if you need access.
            </div>
          )}

          <button
            onClick={() => setSelectedRole(null)}
            style={{
              background: 'transparent',
              color: '#64748b',
              border: 'none',
              fontSize: '0.9rem',
              cursor: 'pointer',
              padding: '0.5rem',
              transition: 'color 0.2s ease',
              fontFamily: '"Inter", sans-serif'
            }}
            onMouseOver={(e) => e.target.style.color = '#374151'}
            onMouseOut={(e) => e.target.style.color = '#64748b'}
          >
            ← Back to role selection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Hero Section */}
      <div style={{
        padding: '3rem 2rem 2rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)
          `,
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
          zIndex: '10'
        }}>
          {/* Logo */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '18px',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              border: '2px solid rgba(255, 255, 255, 0.3)'
            }}>🎉</div>
            <div style={{ textAlign: 'left' }}>
              <h1 style={{
                fontSize: '3.5rem',
                fontWeight: '800',
                margin: '0',
                letterSpacing: '-0.02em',
                textShadow: '0 4px 20px rgba(0,0,0,0.3)',
                fontFamily: '"Poppins", sans-serif'
              }}>Eventify</h1>
              <p style={{
                fontSize: '1rem',
                margin: '0',
                opacity: '0.9',
                fontWeight: '500',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontFamily: '"Inter", sans-serif'
              }}>Make Every Event Extraordinary</p>
            </div>
          </div>
          
          <h2 style={{
            fontSize: '2.8rem',
            fontWeight: '700',
            margin: '0 0 1rem 0',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 10px rgba(0,0,0,0.2)',
            lineHeight: '1.1',
            fontFamily: '"Poppins", sans-serif'
          }}>Your Dream Events, Perfectly Planned</h2>
          
          <p style={{
            fontSize: '1.3rem',
            margin: '0 0 2rem 0',
            opacity: '0.9',
            lineHeight: '1.5',
            maxWidth: '700px',
            marginLeft: 'auto',
            marginRight: 'auto',
            fontFamily: '"Inter", sans-serif',
            fontWeight: '400'
          }}>
            Connect with beautiful venues and expert planners to create unforgettable experiences
          </p>

          {/* Trust Numbers */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '3rem',
            flexWrap: 'wrap',
            marginTop: '2rem'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '2.2rem',
                fontWeight: '800',
                marginBottom: '0.25rem',
                textShadow: '0 2px 10px rgba(0,0,0,0.2)',
                fontFamily: '"Poppins", sans-serif'
              }}>10,000+</div>
              <div style={{
                fontSize: '0.9rem',
                opacity: '0.9',
                fontWeight: '500',
                fontFamily: '"Inter", sans-serif'
              }}>Happy Clients</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '2.2rem',
                fontWeight: '800',
                marginBottom: '0.25rem',
                textShadow: '0 2px 10px rgba(0,0,0,0.2)',
                fontFamily: '"Poppins", sans-serif'
              }}>500+</div>
              <div style={{
                fontSize: '0.9rem',
                opacity: '0.9',
                fontWeight: '500',
                fontFamily: '"Inter", sans-serif'
              }}>Beautiful Venues</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '2.2rem',
                fontWeight: '800',
                marginBottom: '0.25rem',
                textShadow: '0 2px 10px rgba(0,0,0,0.2)',
                fontFamily: '"Poppins", sans-serif'
              }}>50,000+</div>
              <div style={{
                fontSize: '0.9rem',
                opacity: '0.9',
                fontWeight: '500',
                fontFamily: '"Inter", sans-serif'
              }}>Successful Events</div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN LOGIN/REGISTER SECTION - NOW PRIORITY */}
      <div style={{
        padding: '4rem 2rem',
        background: 'white',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '700px',
          margin: '0 auto'
        }}>
          <h3 style={{
            fontSize: '2.8rem',
            fontWeight: '800',
            color: '#0f172a',
            margin: '0 0 1rem 0',
            fontFamily: '"Poppins", sans-serif',
            letterSpacing: '-0.02em'
          }}>Join Our Platform</h3>
          
          <p style={{
            color: '#64748b',
            fontSize: '1.3rem',
            margin: '0 0 3rem 0',
            lineHeight: '1.5',
            fontFamily: '"Inter", sans-serif',
            fontWeight: '400'
          }}>Choose your role to start creating amazing events</p>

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
                  padding: '2rem',
                  border: '2px solid #f1f5f9',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  background: 'white'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = type.color;
                  e.target.style.boxShadow = `0 15px 35px ${type.color}20`;
                  e.target.style.transform = 'translateY(-5px)';
                  e.target.style.background = type.bgColor;
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#f1f5f9';
                  e.target.style.boxShadow = 'none';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.background = 'white';
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '20px',
                    background: `linear-gradient(135deg, ${type.color}, ${type.color}dd)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    boxShadow: `0 10px 30px ${type.color}30`,
                    flexShrink: 0
                  }}>
                    {type.icon}
                  </div>
                  
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <h4 style={{
                      fontSize: '1.6rem',
                      fontWeight: '700',
                      color: '#0f172a',
                      margin: '0 0 0.5rem 0',
                      fontFamily: '"Poppins", sans-serif'
                    }}>{type.title}</h4>
                    <p style={{
                      color: '#64748b',
                      margin: '0',
                      fontSize: '1.1rem',
                      lineHeight: '1.4',
                      fontFamily: '"Inter", sans-serif',
                      fontWeight: '400'
                    }}>{type.description}</p>
                  </div>

                  <div style={{
                    fontSize: '2rem',
                    color: '#64748b'
                  }}>
                    →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section - NOW SECONDARY */}
      <div style={{
        padding: '4rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h3 style={{
            fontSize: '2.4rem',
            fontWeight: '700',
            color: '#0f172a',
            margin: '0 0 2rem 0',
            letterSpacing: '-0.02em',
            lineHeight: '1.2',
            fontFamily: '"Poppins", sans-serif'
          }}>Perfect for Every Celebration</h3>
          
          <div style={{
            fontSize: '1.2rem',
            color: '#475569',
            lineHeight: '1.7',
            marginBottom: '3rem',
            textAlign: 'left',
            fontFamily: '"Inter", sans-serif',
            fontWeight: '400'
          }}>
            <p style={{ margin: '0 0 2rem 0' }}>
              Whether you're planning a <span style={{ fontWeight: '600', fontFamily: '"Poppins", sans-serif' }}>magical wedding</span>, 
              corporate conference, birthday celebration, or educational workshop, Eventify connects you with the 
              perfect venues and expert professionals.
            </p>
            
            <p style={{ margin: '0 0 2rem 0' }}>
              Our platform brings together <span style={{ fontWeight: '600', fontFamily: '"Poppins", sans-serif' }}>property owners</span>, 
              <span style={{ fontWeight: '600', fontFamily: '"Poppins", sans-serif' }}> event management agencies</span>, 
              and <span style={{ fontWeight: '600', fontFamily: '"Poppins", sans-serif' }}>venue managers</span> to create 
              seamless event experiences.
            </p>
            
            <p style={{ margin: '0' }}>
              From the first idea to the final celebration, we provide everything you need 
              to make your events truly <span style={{ fontWeight: '600', fontFamily: '"Poppins", sans-serif' }}>extraordinary</span>.
            </p>
          </div>

          {/* Simple Benefits */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            fontSize: '1rem',
            color: '#059669',
            fontWeight: '600',
            fontFamily: '"Inter", sans-serif'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '2rem' }}>✨</span>
              <span>Expert Event Planning</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '2rem' }}>🏆</span>
              <span>Premium Venues</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '2rem' }}>💎</span>
              <span>Personalized Service</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '2rem' }}>🎯</span>
              <span>Perfect Execution</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default LoginRegisterPage;
