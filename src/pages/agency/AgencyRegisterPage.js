// src/pages/agency/AgencyRegisterPage.js (NEW - Management Agency Registration)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AgencyRegisterPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    agencyName: '',
    contactPersonName: '',
    email: '',
    phone: '',
    businessRegistrationNumber: '',
    experience: '',
    specialization: [],
    password: '',
    confirmPassword: '',
    aadharNumber: '',
    aadharOTP: ''
  });

  const [aadharVerified, setAadharVerified] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const specializations = [
    'Wedding Events',
    'Corporate Events', 
    'Birthday Parties',
    'Cultural Events',
    'Religious Ceremonies',
    'Conference Management',
    'Exhibition Management',
    'Sports Events'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSpecializationChange = (specialization) => {
    setFormData(prev => ({
      ...prev,
      specialization: prev.specialization.includes(specialization)
        ? prev.specialization.filter(s => s !== specialization)
        : [...prev.specialization, specialization]
    }));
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
    navigate('/agency/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f3e7ff 0%, #e0c3fc 100%)',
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
            color: '#805ad5',
            marginBottom: '0.5rem'
          }}>Agency Registration</h1>
          <p style={{ color: '#64748b' }}>Join as a Management Agency</p>
          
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
              background: currentStep >= 1 ? '#805ad5' : '#e2e8f0',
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
              background: currentStep >= 2 ? '#805ad5' : '#e2e8f0'
            }}></div>
            <div style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '50%',
              background: currentStep >= 2 ? '#805ad5' : '#e2e8f0',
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
            <span>Agency Details</span>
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
              }}>Contact Person's Aadhar Number *</label>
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
                  background: formData.aadharNumber.length === 12 ? '#805ad5' : '#cbd5e0',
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

        {/* Step 2: Agency Details */}
        {currentStep === 2 && (
          <form onSubmit={handleSubmit}>
            <h3 style={{ 
              fontSize: '1.2rem', 
              fontWeight: '600', 
              color: '#2d3748', 
              marginBottom: '1rem',
              textAlign: 'center'
            }}>🏢 Agency Details</h3>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Agency Name *</label>
              <input
                type="text"
                name="agencyName"
                value={formData.agencyName}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Enter agency name"
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Contact Person Name *</label>
              <input
                type="text"
                name="contactPersonName"
                value={formData.contactPersonName}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Enter contact person name"
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Business Registration Number *</label>
              <input
                type="text"
                name="businessRegistrationNumber"
                value={formData.businessRegistrationNumber}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
                placeholder="Enter business registration number"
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
                placeholder="Enter agency email"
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
                placeholder="Enter phone number"
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Years of Experience *</label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
              >
                <option value="">Select experience</option>
                <option value="0-1">0-1 years</option>
                <option value="2-5">2-5 years</option>
                <option value="6-10">6-10 years</option>
                <option value="10+">10+ years</option>
              </select>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Specialization *</label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.5rem'
              }}>
                {specializations.map((spec) => (
                  <label
                    key={spec}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: '0.9rem',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={formData.specialization.includes(spec)}
                      onChange={() => handleSpecializationChange(spec)}
                      style={{ marginRight: '0.5rem', accentColor: '#805ad5' }}
                    />
                    {spec}
                  </label>
                ))}
              </div>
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
                background: '#805ad5',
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
              Complete Agency Registration
            </button>
          </form>
        )}

        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <p style={{ color: '#64748b' }}>
            Already have an account?{' '}
            <button
              onClick={() => navigate('/agency/login')}
              style={{
                background: 'none',
                border: 'none',
                color: '#805ad5',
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

export default AgencyRegisterPage;
