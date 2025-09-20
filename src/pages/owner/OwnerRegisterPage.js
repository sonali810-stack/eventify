// src/pages/owner/OwnerRegisterPage.js (Updated with Aadhar Authentication)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OwnerRegisterPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    password: '',
    confirmPassword: '',
    aadharNumber: '',
    aadharOTP: ''
  });

  const [aadharVerified, setAadharVerified] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSendOTP = () => {
    if (formData.aadharNumber.length === 12) {
      setOtpSent(true);
      alert('OTP sent to your registered mobile number with Aadhar!');
    } else {
      alert('Please enter valid 12-digit Aadhar number');
    }
  };

  const handleVerifyOTP = () => {
    if (formData.aadharOTP === '123456') { // Mock OTP
      setAadharVerified(true);
      alert('Aadhar verified successfully!');
      setCurrentStep(2);
    } else {
      alert('Invalid OTP. Please try again.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (!aadharVerified) {
      alert('Please complete Aadhar verification first');
      return;
    }
    navigate('/owner/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e6fffa 0%, #c6f6d5 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '3rem',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '500px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#38a169',
            marginBottom: '0.5rem'
          }}>Owner Registration</h1>
          <p style={{ color: '#64748b' }}>Register as a property owner</p>
          
          {/* Step indicator */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '1.5rem'
          }}>
            <div style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '50%',
              background: currentStep >= 1 ? '#38a169' : '#e2e8f0',
              color: currentStep >= 1 ? 'white' : '#a0aec0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
              fontWeight: '600'
            }}>1</div>
            <div style={{
              width: '2rem',
              height: '2px',
              background: currentStep >= 2 ? '#38a169' : '#e2e8f0'
            }}></div>
            <div style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '50%',
              background: currentStep >= 2 ? '#38a169' : '#e2e8f0',
              color: currentStep >= 2 ? 'white' : '#a0aec0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
              fontWeight: '600'
            }}>2</div>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '0.5rem',
            fontSize: '0.8rem',
            color: '#64748b'
          }}>
            <span>Aadhar Verification</span>
            <span>Business Details</span>
          </div>
        </div>

        {/* Step 1: Aadhar Verification */}
        {currentStep === 1 && (
          <div>
            <h3 style={{ 
              fontSize: '1.2rem', 
              fontWeight: '600', 
              color: '#2d3748', 
              marginBottom: '1rem',
              textAlign: 'center'
            }}>🪪 Aadhar Verification</h3>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Aadhar Number *</label>
              <input
                type="text"
                name="aadharNumber"
                value={formData.aadharNumber}
                onChange={handleChange}
                maxLength="12"
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Enter 12-digit Aadhar number"
              />
              <p style={{
                fontSize: '0.8rem',
                color: '#a0aec0',
                margin: '0.25rem 0 0 0'
              }}>Your Aadhar details are secure and encrypted</p>
            </div>

            {!otpSent ? (
              <button
                type="button"
                onClick={handleSendOTP}
                disabled={formData.aadharNumber.length !== 12}
                style={{
                  width: '100%',
                  background: formData.aadharNumber.length === 12 ? '#38a169' : '#cbd5e0',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: formData.aadharNumber.length === 12 ? 'pointer' : 'not-allowed'
                }}
              >
                Send OTP
              </button>
            ) : (
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Enter OTP *</label>
                  <input
                    type="text"
                    name="aadharOTP"
                    value={formData.aadharOTP}
                    onChange={handleChange}
                    maxLength="6"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    placeholder="Enter 6-digit OTP"
                  />
                  <p style={{
                    fontSize: '0.8rem',
                    color: '#a0aec0',
                    margin: '0.25rem 0 0 0'
                  }}>Demo OTP: 123456</p>
                </div>

                <button
                  type="button"
                  onClick={handleVerifyOTP}
                  disabled={formData.aadharOTP.length !== 6}
                  style={{
                    width: '100%',
                    background: formData.aadharOTP.length === 6 ? '#10b981' : '#cbd5e0',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: formData.aadharOTP.length === 6 ? 'pointer' : 'not-allowed'
                  }}
                >
                  {aadharVerified ? '✅ Verified' : 'Verify OTP'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Business Details */}
        {currentStep === 2 && (
          <form onSubmit={handleSubmit}>
            <h3 style={{ 
              fontSize: '1.2rem', 
              fontWeight: '600', 
              color: '#2d3748', 
              marginBottom: '1rem',
              textAlign: 'center'
            }}>🏢 Business Details</h3>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Enter your full name"
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Business Name *</label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Enter your business name"
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Enter your email"
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Enter your phone number"
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Create a password"
              />
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Confirm your password"
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                background: '#38a169',
                color: 'white',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              Complete Registration
            </button>
          </form>
        )}

        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <p style={{ color: '#64748b' }}>
            Already have an account?{' '}
            <button
              onClick={() => navigate('/owner/login')}
              style={{
                background: 'none',
                border: 'none',
                color: '#38a169',
                textDecoration: 'underline',
                cursor: 'pointer'
              }}
            >
              Login here
            </button>
          </p>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'none',
              border: 'none',
              color: '#64748b',
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default OwnerRegisterPage;
