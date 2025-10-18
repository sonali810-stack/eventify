// src/pages/AuthPage.js (COMPLETE - Agency Login Fixed)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState('register');
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [canResendOtp, setCanResendOtp] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Form states
  const [registerData, setRegisterData] = useState({
    userType: '',
    organizationName: '',
    fullName: '',
    username: '',
    email: '',
    phone: '',
    aadharNumber: '',
    password: '',
    confirmPassword: ''
  });

  const [loginData, setLoginData] = useState({
    identifier: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  // Fixed credentials
  const FIXED_CREDENTIALS = {
    admin: { username: 'admin', password: 'admin123', redirect: '/admin/dashboard' },
    manager: { username: 'manager', password: 'manager123', redirect: '/manager/dashboard' }
  };

  // User type options for registration
  const userTypeOptions = [
    { value: 'owner', label: 'Property Owner', icon: '🏢', description: 'Own and manage venues' },
    { value: 'agency', label: 'Event Agency', icon: '🎯', description: 'Plan and organize events' }
  ];

  // Start OTP timer
  useEffect(() => {
    let interval;
    if (currentView === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer(timer => timer - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResendOtp(true);
    }
    return () => clearInterval(interval);
  }, [currentView, timer]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.custom-dropdown')) {
        setDropdownOpen(false);
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Form validation
  const validateRegistration = () => {
    const newErrors = {};

    if (!registerData.userType) newErrors.userType = 'Please select registration type';
    if (!registerData.organizationName.trim()) newErrors.organizationName = `${registerData.userType === 'owner' ? 'Business' : 'Agency'} name is required`;
    if (!registerData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!registerData.username.trim()) newErrors.username = 'Username is required';
    else if (registerData.username.length < 3) newErrors.username = 'Username must be at least 3 characters';
    if (!registerData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(registerData.email)) newErrors.email = 'Invalid email format';
    if (!registerData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(registerData.phone)) newErrors.phone = 'Phone number must be 10 digits';
    if (!registerData.aadharNumber.trim()) newErrors.aadharNumber = 'Aadhar number is required';
    else if (!/^\d{12}$/.test(registerData.aadharNumber)) newErrors.aadharNumber = 'Aadhar number must be 12 digits';
    if (!registerData.password) newErrors.password = 'Password is required';
    else if (registerData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (registerData.password !== registerData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateLogin = () => {
    const newErrors = {};
    
    if (!loginData.identifier.trim()) newErrors.identifier = 'Username or email is required';
    if (!loginData.password) newErrors.password = 'Password is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle registration
  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!validateRegistration()) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setCurrentView('otp');
      setTimer(60);
      setCanResendOtp(false);
    }, 1500);
  };

  // Handle OTP verification
  const handleOtpVerification = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setErrors({ otp: 'Please enter complete 6-digit OTP' });
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const registrationInfo = {
        ...registerData,
        registrationDate: new Date().toISOString(),
        verified: true
      };
      
      // Store with userType prefix (owner or agency)
      localStorage.setItem(`${registerData.userType}_registration_${registerData.username}`, JSON.stringify(registrationInfo));
      
      console.log('✅ Registration stored:', `${registerData.userType}_registration_${registerData.username}`);
      
      setIsLoading(false);
      setCurrentView('success');
      
      setTimeout(() => {
        setCurrentView('login');
        setLoginData(prev => ({ ...prev, identifier: registerData.username }));
      }, 3000);
    }, 2000);
  };

  // FIXED: Smart credential detection for login
  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!validateLogin()) return;

    setIsLoading(true);

    setTimeout(() => {
      let loginSuccess = false;
      let redirectPath = '';

      // Check if admin credentials
      if (loginData.identifier === FIXED_CREDENTIALS.admin.username && 
          loginData.password === FIXED_CREDENTIALS.admin.password) {
        loginSuccess = true;
        redirectPath = FIXED_CREDENTIALS.admin.redirect;
        localStorage.setItem('adminAuthenticated', 'true');
        localStorage.setItem('adminUsername', 'admin');
        localStorage.setItem('adminLoginTime', new Date().toISOString());
      }
      // Check if manager credentials
      else if (loginData.identifier === FIXED_CREDENTIALS.manager.username && 
               loginData.password === FIXED_CREDENTIALS.manager.password) {
        loginSuccess = true;
        redirectPath = FIXED_CREDENTIALS.manager.redirect;
        localStorage.setItem('managerAuthenticated', 'true');
        localStorage.setItem('managerUsername', 'manager');
        localStorage.setItem('managerLoginTime', new Date().toISOString());
      }
      // Check registered users (owner and agency)
      else {
        // Try to find user as owner first
        let ownerKey = `owner_registration_${loginData.identifier}`;
        let ownerData = localStorage.getItem(ownerKey);
        
        // Try to find user as agency
        let agencyKey = `agency_registration_${loginData.identifier}`;
        let agencyData = localStorage.getItem(agencyKey);
        
        // Check if we found owner user
        if (ownerData) {
          const userData = JSON.parse(ownerData);
          // Check password OR check if they used email to login
          if (userData.password === loginData.password) {
            loginSuccess = true;
            redirectPath = '/owner/dashboard';
            localStorage.setItem('ownerAuthenticated', 'true');
            localStorage.setItem('ownerData', JSON.stringify(userData));
            localStorage.setItem('ownerLoginTime', new Date().toISOString());
          }
        } 
        // Check if we found agency user
        else if (agencyData) {
          const userData = JSON.parse(agencyData);
          // Check password OR check if they used email to login
          if (userData.password === loginData.password) {
            loginSuccess = true;
            redirectPath = '/agency/dashboard';
            localStorage.setItem('agencyAuthenticated', 'true');
            localStorage.setItem('agencyData', JSON.stringify(userData));
            localStorage.setItem('agencyLoginTime', new Date().toISOString());
          }
        }
        // If not found by username, try email lookup
        else {
          // Search through all localStorage keys to find matching email
          const allKeys = Object.keys(localStorage);
          
          for (let key of allKeys) {
            if (key.startsWith('owner_registration_') || key.startsWith('agency_registration_')) {
              try {
                const storedData = JSON.parse(localStorage.getItem(key));
                
                // Check if email matches and password is correct
                if (storedData.email === loginData.identifier && storedData.password === loginData.password) {
                  loginSuccess = true;
                  
                  if (key.startsWith('owner_registration_')) {
                    redirectPath = '/owner/dashboard';
                    localStorage.setItem('ownerAuthenticated', 'true');
                    localStorage.setItem('ownerData', JSON.stringify(storedData));
                    localStorage.setItem('ownerLoginTime', new Date().toISOString());
                  } else if (key.startsWith('agency_registration_')) {
                    redirectPath = '/agency/dashboard';
                    localStorage.setItem('agencyAuthenticated', 'true');
                    localStorage.setItem('agencyData', JSON.stringify(storedData));
                    localStorage.setItem('agencyLoginTime', new Date().toISOString());
                  }
                  break;
                }
              } catch (e) {
                continue;
              }
            }
          }
        }
      }

      setIsLoading(false);

      if (loginSuccess) {
        navigate(redirectPath);
      } else {
        setErrors({ login: 'Invalid credentials. Please check your username/email and password.' });
      }
    }, 1500);
  };

  // Handle OTP input
  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const resendOtp = () => {
    setTimer(60);
    setCanResendOtp(false);
    setOtp(['', '', '', '', '', '']);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a1e 0%, #1a1a2e 50%, #16213e 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    }}>
      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .slide-in-up { animation: slideInUp 0.8s ease-out; }
        .fade-in { animation: fadeIn 0.5s ease-out; }
        .pulse { animation: pulse 2s infinite; }
        .spin { animation: spin 1s linear infinite; }
        .float { animation: float 3s ease-in-out infinite; }

        input:focus, select:focus {
          outline: none !important;
          border-color: #4A90E2 !important;
          box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.15) !important;
          transform: translateY(-2px);
        }

        .input-group {
          position: relative;
          width: 100%;
          margin-bottom: 1.5rem;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.4);
          font-size: 1.1rem;
          pointer-events: none;
          z-index: 2;
        }

        .input-with-icon {
          padding-left: 3rem !important;
        }

        .custom-dropdown {
          position: relative;
          width: 100%;
          margin-bottom: 1.5rem;
          z-index: 10000;
        }

        .dropdown-button {
          width: 100%;
          padding: 1.2rem;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          color: white;
          font-size: 1rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          justify-content: space-between;
          align-items: center;
          backdrop-filter: blur(10px);
        }

        .dropdown-button:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(74, 144, 226, 0.3);
          transform: translateY(-2px);
        }

        .dropdown-options {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: rgba(16, 21, 62, 0.98);
          backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          margin-top: 0.5rem;
          z-index: 99999;
          overflow: hidden;
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.6);
        }

        .dropdown-option {
          padding: 1.2rem;
          cursor: pointer;
          transition: all 0.2s ease;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .dropdown-option:last-child {
          border-bottom: none;
        }

        .dropdown-option:hover {
          background: rgba(74, 144, 226, 0.2);
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        .form-grid.two-cols {
          grid-template-columns: 1fr 1fr;
        }

        @media (max-width: 768px) {
          .form-grid.two-cols {
            grid-template-columns: 1fr;
          }
        }

        .enhanced-button {
          background: linear-gradient(135deg, rgba(74, 144, 226, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%);
          border: 1px solid rgba(74, 144, 226, 0.3);
          color: #4A90E2;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          font-size: 1rem;
          text-decoration: none;
          display: inline-block;
          text-align: center;
        }

        .enhanced-button:hover {
          background: linear-gradient(135deg, rgba(74, 144, 226, 0.3) 0%, rgba(168, 85, 247, 0.3) 100%);
          border-color: rgba(74, 144, 226, 0.5);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(74, 144, 226, 0.2);
        }
      `}</style>

      {/* Back to Home Button */}
      <button
        onClick={() => navigate('/')}
        style={{
          position: 'fixed',
          top: '1.5rem',
          left: '1.5rem',
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          color: 'white',
          padding: '0.75rem 1rem',
          borderRadius: '12px',
          cursor: 'pointer',
          fontSize: '0.9rem',
          fontWeight: '500',
          transition: 'all 0.3s ease',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}
        onMouseEnter={(e) => {
          e.target.style.background = 'rgba(74, 144, 226, 0.2)';
          e.target.style.borderColor = 'rgba(74, 144, 226, 0.4)';
          e.target.style.transform = 'translateX(-5px)';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'rgba(255, 255, 255, 0.08)';
          e.target.style.borderColor = 'rgba(255, 255, 255, 0.15)';
          e.target.style.transform = 'translateX(0)';
        }}
      >
        ← Back to Home
      </button>

      {/* Main Auth Container */}
      <div className="slide-in-up" style={{
        background: 'rgba(255, 255, 255, 0.04)',
        backdropFilter: 'blur(25px)',
        borderRadius: '20px',
        padding: '3rem',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        width: '100%',
        maxWidth: currentView === 'register' ? '800px' : '500px',
        transition: 'all 0.5s ease'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem'
        }}>
          <div className="float" style={{
            width: '65px',
            height: '65px',
            background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
            borderRadius: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.2rem auto',
            boxShadow: '0 12px 35px rgba(74, 144, 226, 0.4)'
          }}>
            <span style={{ 
              color: 'white', 
              fontSize: '2rem', 
              fontWeight: '700'
            }}>E</span>
          </div>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: '700',
            color: 'white',
            margin: '0 0 0.5rem 0',
            background: 'linear-gradient(135deg, #ffffff 0%, #4A90E2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {currentView === 'register' ? 'Join Eventify' : 
             currentView === 'login' ? 'Welcome Back' : 
             currentView === 'otp' ? 'Verify Your Phone' :
             'Registration Successful!'}
          </h1>
          <p style={{
            color: 'rgba(255, 255, 255, 0.7)',
            margin: '0',
            fontSize: '1rem',
            lineHeight: '1.5'
          }}>
            {currentView === 'register' ? 'Create your account to start managing events' : 
             currentView === 'login' ? 'Sign in to access your dashboard' : 
             currentView === 'otp' ? `We've sent a 6-digit code to +91 ${registerData.phone}` :
             'Your account has been created successfully'}
          </p>
        </div>

        {/* Registration Success View */}
        {currentView === 'success' && (
          <div className="fade-in" style={{ textAlign: 'center' }}>
            <div className="pulse" style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem auto',
              fontSize: '2.5rem',
              boxShadow: '0 15px 40px rgba(16, 185, 129, 0.4)'
            }}>
              ✅
            </div>
            
            <h3 style={{
              fontSize: '1.6rem',
              fontWeight: '600',
              color: 'white',
              marginBottom: '1rem'
            }}>Account Created Successfully!</h3>
            
            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: '1.6',
              marginBottom: '2rem',
              maxWidth: '350px',
              margin: '0 auto 2rem auto'
            }}>
              Your account has been verified and created. Redirecting to login page...
            </p>

            <div style={{
              width: '50px',
              height: '50px',
              border: '3px solid rgba(74, 144, 226, 0.3)',
              borderTop: '3px solid #4A90E2',
              borderRadius: '50%',
              margin: '0 auto',
              animation: 'spin 1s linear infinite'
            }}></div>
          </div>
        )}

        {/* OTP Verification View */}
        {currentView === 'otp' && (
          <div className="fade-in">
            <div style={{
              textAlign: 'center',
              marginBottom: '2.5rem'
            }}>
              <div className="float" style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem auto',
                fontSize: '2.5rem',
                boxShadow: '0 15px 40px rgba(74, 144, 226, 0.4)'
              }}>
                📱
              </div>
              
              {/* OTP Input */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '0.8rem',
                marginBottom: '1.5rem'
              }}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    maxLength={1}
                    style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      backdropFilter: 'blur(10px)',
                      border: `2px solid ${digit ? '#4A90E2' : 'rgba(255, 255, 255, 0.15)'}`,
                      borderRadius: '10px',
                      color: 'white',
                      fontSize: '1.5rem',
                      textAlign: 'center',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </div>

              {errors.otp && (
                <p style={{ color: '#EF4444', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  {errors.otp}
                </p>
              )}

              {/* Timer and Resend */}
              <div style={{ marginBottom: '1.5rem' }}>
                {timer > 0 ? (
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                    Resend OTP in <strong>{timer}</strong> seconds
                  </p>
                ) : (
                  <button
                    onClick={resendOtp}
                    className="enhanced-button"
                  >
                    Resend OTP
                  </button>
                )}
              </div>

              {/* Verify Button */}
              <button
                onClick={handleOtpVerification}
                disabled={isLoading}
                style={{
                  background: isLoading ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2.5rem',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 25px rgba(74, 144, 226, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  margin: '0 auto 1rem auto'
                }}
              >
                {isLoading && <div className="spin" style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%'
                }} />}
                {isLoading ? 'Verifying...' : 'Verify OTP'}
              </button>

              <button
                onClick={() => setCurrentView('register')}
                className="enhanced-button"
              >
                ← Back to Registration
              </button>
            </div>
          </div>
        )}

        {/* Registration View */}
        {currentView === 'register' && (
          <form onSubmit={handleRegister} className="fade-in">
            {/* Account Type Dropdown */}
            <div className="custom-dropdown">
              <button
                type="button"
                className="dropdown-button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDropdownOpen(!dropdownOpen);
                }}
                style={{
                  borderColor: errors.userType ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {registerData.userType ? (
                    <>
                      <span>{userTypeOptions.find(opt => opt.value === registerData.userType)?.icon}</span>
                      <span>{userTypeOptions.find(opt => opt.value === registerData.userType)?.label}</span>
                    </>
                  ) : (
                    <span style={{ color: 'rgba(255, 255, 255, 0.5)' }}>Select Registration Type</span>
                  )}
                </div>
                <span style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>
                  ▼
                </span>
              </button>

              {dropdownOpen && (
                <div className="dropdown-options">
                  {userTypeOptions.map((option) => (
                    <div
                      key={option.value}
                      className="dropdown-option"
                      onClick={() => {
                        setRegisterData(prev => ({ ...prev, userType: option.value }));
                        setDropdownOpen(false);
                        setErrors(prev => ({ ...prev, userType: '' }));
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>{option.icon}</span>
                        <div>
                          <div style={{ color: 'white', fontWeight: '600', marginBottom: '0.25rem' }}>
                            {option.label}
                          </div>
                          <div style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.85rem' }}>
                            {option.description}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {errors.userType && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.userType}</span>}
            </div>

            {/* Organization/Business Name */}
            <div className="input-group">
              <div className="input-icon">🏢</div>
              <input
                type="text"
                value={registerData.organizationName}
                onChange={(e) => setRegisterData(prev => ({ ...prev, organizationName: e.target.value }))}
                className="input-with-icon"
                style={{
                  width: '100%',
                  padding: '1.2rem',
                  background: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${errors.organizationName ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                placeholder={registerData.userType === 'owner' ? 'Your business name' : 'Your agency name'}
              />
              {errors.organizationName && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.organizationName}</span>}
            </div>

            {/* Full Name */}
            <div className="input-group">
              <div className="input-icon">👤</div>
              <input
                type="text"
                value={registerData.fullName}
                onChange={(e) => setRegisterData(prev => ({ ...prev, fullName: e.target.value }))}
                className="input-with-icon"
                style={{
                  width: '100%',
                  padding: '1.2rem',
                  background: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${errors.fullName ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                placeholder="Enter your full name"
              />
              {errors.fullName && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.fullName}</span>}
            </div>

            {/* Username and Email */}
            <div className="form-grid two-cols">
              <div className="input-group">
                <div className="input-icon">@</div>
                <input
                  type="text"
                  value={registerData.username}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, username: e.target.value }))}
                  className="input-with-icon"
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${errors.username ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Choose a unique username"
                />
                {errors.username && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.username}</span>}
              </div>

              <div className="input-group">
                <div className="input-icon">📧</div>
                <input
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, email: e.target.value }))}
                  className="input-with-icon"
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${errors.email ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Enter your email address"
                />
                {errors.email && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.email}</span>}
              </div>
            </div>

            {/* Phone and Aadhar */}
            <div className="form-grid two-cols">
              <div className="input-group">
                <div className="input-icon">📞</div>
                <input
                  type="tel"
                  value={registerData.phone}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, phone: e.target.value }))}
                  className="input-with-icon"
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${errors.phone ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  placeholder="10-digit phone number"
                />
                {errors.phone && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.phone}</span>}
              </div>

              <div className="input-group">
                <div className="input-icon">🆔</div>
                <input
                  type="text"
                  value={registerData.aadharNumber}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, aadharNumber: e.target.value }))}
                  className="input-with-icon"
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${errors.aadharNumber ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  placeholder="12-digit Aadhar number"
                />
                {errors.aadharNumber && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.aadharNumber}</span>}
              </div>
            </div>

            {/* Password and Confirm Password */}
            <div className="form-grid two-cols">
              <div className="input-group">
                <div className="input-icon">🔑</div>
                <input
                  type="password"
                  value={registerData.password}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, password: e.target.value }))}
                  className="input-with-icon"
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${errors.password ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Create a strong password"
                />
                {errors.password && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.password}</span>}
              </div>

              <div className="input-group">
                <div className="input-icon">🔐</div>
                <input
                  type="password"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  className="input-with-icon"
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${errors.confirmPassword ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.confirmPassword}</span>}
              </div>
            </div>

            {/* Submit Button */}
            <div style={{ 
              textAlign: 'center',
              marginTop: '2rem'
            }}>
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  background: isLoading ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '1.2rem 4rem',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 10px 30px rgba(74, 144, 226, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  margin: '0 auto 2rem auto'
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 15px 40px rgba(74, 144, 226, 0.5)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLoading) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 10px 30px rgba(74, 144, 226, 0.4)';
                  }
                }}
              >
                {isLoading && <div className="spin" style={{
                  width: '18px',
                  height: '18px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%'
                }} />}
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </button>

              <p style={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '1rem',
                marginBottom: '1rem'
              }}>
                Already have an account?
              </p>

              <button
                type="button"
                onClick={() => setCurrentView('login')}
                className="enhanced-button"
                style={{
                  fontSize: '1.1rem',
                  padding: '1.2rem 3rem'
                }}
              >
                Login here
              </button>
            </div>
          </form>
        )}

        {/* Login View */}
        {currentView === 'login' && (
          <form onSubmit={handleLogin} className="fade-in">
            {/* Username/Email */}
            <div className="input-group">
              <div className="input-icon">👤</div>
              <input
                type="text"
                value={loginData.identifier}
                onChange={(e) => setLoginData(prev => ({ ...prev, identifier: e.target.value }))}
                className="input-with-icon"
                style={{
                  width: '100%',
                  padding: '1.2rem',
                  background: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${errors.identifier ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                placeholder="Enter your username or email"
              />
              {errors.identifier && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.identifier}</span>}
            </div>

            {/* Password */}
            <div className="input-group">
              <div className="input-icon">🔑</div>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                className="input-with-icon"
                style={{
                  width: '100%',
                  padding: '1.2rem',
                  background: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${errors.password ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                placeholder="Enter your password"
              />
              {errors.password && <span style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '0.5rem', display: 'block' }}>{errors.password}</span>}
            </div>

            {/* Forgot Password Link */}
            <div style={{ 
              textAlign: 'right', 
              marginBottom: '2rem' 
            }}>
              <button
                type="button"
                onClick={() => alert('The reset password link is sent to the registered email id')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#4A90E2',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#A855F7';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#4A90E2';
                }}
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Error */}
            {errors.login && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '12px',
                padding: '1rem',
                marginBottom: '2rem',
                color: '#EF4444',
                fontSize: '0.9rem',
                textAlign: 'center'
              }}>
                {errors.login}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                background: isLoading ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                color: 'white',
                border: 'none',
                padding: '1.2rem',
                borderRadius: '12px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 30px rgba(74, 144, 226, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                marginBottom: '2rem'
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 15px 40px rgba(74, 144, 226, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 10px 30px rgba(74, 144, 226, 0.4)';
                }
              }}
            >
              {isLoading && <div className="spin" style={{
                width: '18px',
                height: '18px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderTop: '2px solid white',
                borderRadius: '50%'
              }} />}
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>

            {/* Enhanced Register Link */}
            <div style={{
              textAlign: 'center'
            }}>
              <p style={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '1rem',
                marginBottom: '1rem'
              }}>
                Don't have an account?
              </p>
              
              <button
                type="button"
                onClick={() => setCurrentView('register')}
                className="enhanced-button"
                style={{
                  fontSize: '1.1rem',
                  padding: '1.2rem 3rem'
                }}
              >
                Register here
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
