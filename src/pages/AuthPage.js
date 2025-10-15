// src/pages/AuthPage.js (Single Login/Register Page)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
    companyName: ''
  });

  // Predefined credentials for login-only roles
  const predefinedCredentials = {
    admin: { email: 'admin@eventify.com', password: 'admin123' },
    manager: { email: 'manager@eventify.com', password: 'manager123' }
  };

  const roles = [
    { 
      id: 'agency', 
      name: 'Event Agency', 
      icon: '🏢', 
      description: 'Plan and manage events',
      canRegister: true,
      dashboard: '/agency/dashboard'
    },
    { 
      id: 'owner', 
      name: 'Property Owner', 
      icon: '🏠', 
      description: 'List and manage venues',
      canRegister: true,
      dashboard: '/owner/dashboard'
    },
    { 
      id: 'manager', 
      name: 'Venue Manager', 
      icon: '👨‍💼', 
      description: 'Manage venue operations',
      canRegister: false,
      dashboard: '/manager/dashboard'
    },
    { 
      id: 'admin', 
      name: 'System Admin', 
      icon: '⚡', 
      description: 'Administrative control',
      canRegister: false,
      dashboard: '/admin/dashboard'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRole) {
      setError('Please select your role');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      if (isLogin) {
        // Login Logic
        if (selectedRole === 'admin' || selectedRole === 'manager') {
          // Check predefined credentials
          const credentials = predefinedCredentials[selectedRole];
          if (formData.email === credentials.email && formData.password === credentials.password) {
            // Store session
            localStorage.setItem(`${selectedRole}Authenticated`, 'true');
            localStorage.setItem(`${selectedRole}Email`, formData.email);
            localStorage.setItem(`${selectedRole}LoginTime`, new Date().toISOString());
            
            // Navigate to respective dashboard
            navigate(roles.find(role => role.id === selectedRole).dashboard);
          } else {
            setError('Invalid credentials');
          }
        } else {
          // For agency/owner - simulate login (in real app, check with backend)
          if (formData.email && formData.password) {
            localStorage.setItem(`${selectedRole}Authenticated`, 'true');
            localStorage.setItem(`${selectedRole}Email`, formData.email);
            localStorage.setItem(`${selectedRole}LoginTime`, new Date().toISOString());
            
            navigate(roles.find(role => role.id === selectedRole).dashboard);
          } else {
            setError('Please enter valid credentials');
          }
        }
      } else {
        // Register Logic (only for agency/owner)
        if (selectedRole === 'admin' || selectedRole === 'manager') {
          setError('Admin and Manager cannot register. Please contact system administrator.');
          setIsLoading(false);
          return;
        }

        // Validate registration form
        if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
          setError('Please fill all required fields');
          setIsLoading(false);
          return;
        }

        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setIsLoading(false);
          return;
        }

        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters');
          setIsLoading(false);
          return;
        }

        // Simulate registration (in real app, send to backend)
        localStorage.setItem(`${selectedRole}Authenticated`, 'true');
        localStorage.setItem(`${selectedRole}Email`, formData.email);
        localStorage.setItem(`${selectedRole}FullName`, formData.fullName);
        localStorage.setItem(`${selectedRole}LoginTime`, new Date().toISOString());
        
        navigate(roles.find(role => role.id === selectedRole).dashboard);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
    
    setIsLoading(false);
  };

  const currentRole = roles.find(role => role.id === selectedRole);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      fontFamily: '"Inter", sans-serif',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative'
    }}>
      {/* Background Effects */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '15%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(74, 144, 226, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(80px)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '15%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(100px)'
      }} />

      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        style={{
          position: 'absolute',
          top: '2rem',
          left: '2rem',
          background: 'transparent',
          border: '1px solid rgba(74, 144, 226, 0.3)',
          color: '#4A90E2',
          padding: '0.75rem 1.5rem',
          borderRadius: '8px',
          fontWeight: '500',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          fontSize: '0.9rem'
        }}
        onMouseEnter={(e) => {
          e.target.style.background = 'rgba(74, 144, 226, 0.1)';
          e.target.style.borderColor = '#4A90E2';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'transparent';
          e.target.style.borderColor = 'rgba(74, 144, 226, 0.3)';
        }}
      >
        ← Back to Home
      </button>

      {/* Main Auth Container */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(74, 144, 226, 0.2)',
        borderRadius: '20px',
        padding: '3rem',
        width: '100%',
        maxWidth: '900px',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.2)'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto',
            boxShadow: '0 10px 30px rgba(74, 144, 226, 0.4)'
          }}>
            <span style={{ fontSize: '2.5rem' }}>⚡</span>
          </div>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            margin: '0 0 0.5rem 0',
            background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Welcome to Eventify</h1>
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.8)',
            margin: '0'
          }}>
            {isLogin ? 'Sign in to your account' : 'Create your account and start planning'}
          </p>
        </div>

        {/* Login/Register Toggle */}
        <div style={{
          display: 'flex',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          padding: '0.5rem',
          marginBottom: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          {['Login', 'Register'].map((mode) => (
            <button
              key={mode}
              onClick={() => {
                setIsLogin(mode === 'Login');
                setError('');
                setFormData({
                  email: '',
                  password: '',
                  confirmPassword: '',
                  fullName: '',
                  phone: '',
                  companyName: ''
                });
              }}
              style={{
                flex: '1',
                padding: '1rem',
                background: (isLogin && mode === 'Login') || (!isLogin && mode === 'Register') 
                  ? 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)' 
                  : 'transparent',
                color: (isLogin && mode === 'Login') || (!isLogin && mode === 'Register') 
                  ? 'white' 
                  : 'rgba(255,255,255,0.7)',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {mode}
            </button>
          ))}
        </div>

        {/* Role Selection */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{
            fontSize: '1.2rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: 'white'
          }}>Select Your Role</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            {roles.map((role) => {
              const isDisabled = !isLogin && !role.canRegister;
              return (
                <button
                  key={role.id}
                  onClick={() => !isDisabled && setSelectedRole(role.id)}
                  disabled={isDisabled}
                  style={{
                    padding: '1.5rem',
                    background: selectedRole === role.id 
                      ? 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)' 
                      : isDisabled 
                        ? 'rgba(255, 255, 255, 0.03)' 
                        : 'rgba(255, 255, 255, 0.05)',
                    border: selectedRole === role.id 
                      ? '2px solid #4A90E2' 
                      : isDisabled 
                        ? '1px solid rgba(255, 255, 255, 0.1)' 
                        : '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center',
                    position: 'relative',
                    opacity: isDisabled ? 0.5 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!isDisabled && selectedRole !== role.id) {
                      e.target.style.borderColor = 'rgba(74, 144, 226, 0.5)';
                      e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isDisabled && selectedRole !== role.id) {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    }
                  }}
                >
                  {isDisabled && (
                    <div style={{
                      position: 'absolute',
                      top: '0.5rem',
                      right: '0.5rem',
                      background: 'rgba(239, 68, 68, 0.2)',
                      color: '#EF4444',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '6px',
                      fontSize: '0.7rem',
                      fontWeight: '600'
                    }}>
                      Login Only
                    </div>
                  )}
                  <div style={{
                    fontSize: '2rem',
                    marginBottom: '0.5rem'
                  }}>{role.icon}</div>
                  <div style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: selectedRole === role.id ? 'white' : isDisabled ? 'rgba(255,255,255,0.4)' : 'white',
                    marginBottom: '0.25rem'
                  }}>{role.name}</div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: selectedRole === role.id ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.6)'
                  }}>{role.description}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Demo Credentials Helper */}
        {isLogin && (selectedRole === 'admin' || selectedRole === 'manager') && (
          <div style={{
            marginBottom: '2rem',
            padding: '1rem',
            background: 'rgba(74, 144, 226, 0.1)',
            border: '1px solid rgba(74, 144, 226, 0.3)',
            borderRadius: '12px',
            fontSize: '0.9rem',
            color: '#4A90E2'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '0.5rem' }}>
              🔍 {selectedRole === 'admin' ? 'Admin' : 'Manager'} Credentials:
            </div>
            <div>Email: {predefinedCredentials[selectedRole]?.email}</div>
            <div>Password: {predefinedCredentials[selectedRole]?.password}</div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#EF4444',
            padding: '1rem',
            borderRadius: '10px',
            marginBottom: '2rem',
            fontSize: '0.9rem',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        {/* Form */}
        {selectedRole && (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Registration Fields */}
            {!isLogin && (
              <>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      color: 'white',
                      marginBottom: '0.5rem'
                    }}>Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      required
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '8px',
                        color: 'white',
                        fontSize: '1rem',
                        fontFamily: 'inherit',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'rgba(74, 144, 226, 0.5)';
                        e.target.style.boxShadow = '0 0 0 2px rgba(74, 144, 226, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      color: 'white',
                      marginBottom: '0.5rem'
                    }}>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '8px',
                        color: 'white',
                        fontSize: '1rem',
                        fontFamily: 'inherit',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'rgba(74, 144, 226, 0.5)';
                        e.target.style.boxShadow = '0 0 0 2px rgba(74, 144, 226, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>
                
                {selectedRole === 'agency' && (
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      color: 'white',
                      marginBottom: '0.5rem'
                    }}>Company/Agency Name</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="Enter your company name"
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '8px',
                        color: 'white',
                        fontSize: '1rem',
                        fontFamily: 'inherit',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'rgba(74, 144, 226, 0.5)';
                        e.target.style.boxShadow = '0 0 0 2px rgba(74, 144, 226, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                )}
              </>
            )}

            {/* Common Fields */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: 'white',
                marginBottom: '0.5rem'
              }}>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(74, 144, 226, 0.5)';
                  e.target.style.boxShadow = '0 0 0 2px rgba(74, 144, 226, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: !isLogin ? 'repeat(auto-fit, minmax(250px, 1fr))' : '1fr',
              gap: '1rem'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: 'white',
                  marginBottom: '0.5rem'
                }}>Password *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(74, 144, 226, 0.5)';
                    e.target.style.boxShadow = '0 0 0 2px rgba(74, 144, 226, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {!isLogin && (
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: 'white',
                    marginBottom: '0.5rem'
                  }}>Confirm Password *</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Confirm your password"
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      borderRadius: '8px',
                      color: 'white',
                      fontSize: '1rem',
                      fontFamily: 'inherit',
                      transition: 'all 0.3s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'rgba(74, 144, 226, 0.5)';
                      e.target.style.boxShadow = '0 0 0 2px rgba(74, 144, 226, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                background: isLoading ? 'rgba(74, 144, 226, 0.5)' : 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                color: 'white',
                border: 'none',
                padding: '1.2rem 2rem',
                borderRadius: '10px',
                fontSize: '1.1rem',
                fontWeight: '700',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                marginTop: '1rem',
                boxShadow: '0 8px 25px rgba(74, 144, 226, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 12px 35px rgba(74, 144, 226, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 25px rgba(74, 144, 226, 0.3)';
                }
              }}
            >
              {isLoading ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid white',
                    borderTop: '2px solid transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  {isLogin ? 'Signing In...' : 'Creating Account...'}
                </>
              ) : (
                <>
                  {currentRole?.icon} {isLogin ? 'Sign In' : 'Create Account'} as {currentRole?.name}
                </>
              )}
            </button>
          </form>
        )}

        {/* Footer */}
        <div style={{
          marginTop: '2rem',
          textAlign: 'center',
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.6)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '1.5rem'
        }}>
          <p style={{ margin: '0' }}>
            By continuing, you agree to Eventify's Terms of Service and Privacy Policy
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AuthPage;
