// src/pages/owner/AddPropertyPage.js (Updated with Professional CSS)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddPropertyPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    propertyName: '',
    propertyType: '',
    location: '',
    capacity: '',
    pricePerDay: '',
    address: '',
    description: '',
    amenities: [],
    commissionRate: '',
    images: []
  });

  const propertyTypes = [
    'Wedding Hall',
    'Banquet Hall', 
    'Conference Center',
    'Resort',
    'Garden Venue',
    'Hotel',
    'Community Center',
    'Restaurant',
    'Farm House',
    'Beach Venue'
  ];

  const availableAmenities = [
    'Air Conditioning',
    'Parking',
    'Catering Service',
    'Sound System',
    'Lighting',
    'Stage',
    'WiFi',
    'Generator',
    'Security',
    'Washrooms',
    'Green Room',
    'Bar',
    'Kitchen',
    'Garden Area',
    'Swimming Pool',
    'Valet Service'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Property added successfully!');
    navigate('/owner/dashboard');
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e6fffa 0%, #c6f6d5 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '2rem 0'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          padding: '2rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div>
              <h1 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#2d3748',
                margin: '0 0 0.5rem 0'
              }}>Add New Property</h1>
              <p style={{
                color: '#718096',
                margin: '0'
              }}>Create a new property listing with images and details</p>
            </div>
            <button
              onClick={() => navigate('/owner/dashboard')}
              style={{
                background: '#e2e8f0',
                color: '#4a5568',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.background = '#cbd5e0'}
              onMouseOut={(e) => e.target.style.background = '#e2e8f0'}
            >
              ← Back to Dashboard
            </button>
          </div>

          {/* Step Indicator */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {[1, 2, 3].map((step) => (
              <div key={step} style={{
                display: 'flex',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '50%',
                  background: currentStep >= step ? '#38a169' : '#e2e8f0',
                  color: currentStep >= step ? 'white' : '#a0aec0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}>{step}</div>
                {step < 3 && (
                  <div style={{
                    width: '3rem',
                    height: '2px',
                    background: currentStep > step ? '#38a169' : '#e2e8f0',
                    margin: '0 1rem'
                  }}></div>
                )}
              </div>
            ))}
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.9rem',
            color: '#64748b',
            fontWeight: '600'
          }}>
            <span style={{ color: currentStep >= 1 ? '#38a169' : '#64748b' }}>Basic Info</span>
            <span style={{ color: currentStep >= 2 ? '#38a169' : '#64748b' }}>Details & Amenities</span>
            <span style={{ color: currentStep >= 3 ? '#38a169' : '#64748b' }}>Images & Pricing</span>
          </div>
        </div>

        {/* Form Content */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          padding: '2.5rem'
        }}>
          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: '#2d3748',
                  marginBottom: '2rem',
                  textAlign: 'center'
                }}>🏢 Basic Information</h3>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#4a5568',
                      marginBottom: '0.5rem'
                    }}>Property Name *</label>
                    <input
                      type="text"
                      name="propertyName"
                      value={formData.propertyName}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        transition: 'border-color 0.3s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#38a169'}
                      onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                      placeholder="Enter property name"
                    />
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#4a5568',
                      marginBottom: '0.5rem'
                    }}>Property Type *</label>
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        backgroundColor: 'white'
                      }}
                    >
                      <option value="">Select property type</option>
                      {propertyTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#4a5568',
                      marginBottom: '0.5rem'
                    }}>Location (City) *</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                      placeholder="Enter city name"
                    />
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#4a5568',
                      marginBottom: '0.5rem'
                    }}>Capacity (Guests) *</label>
                    <input
                      type="number"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                      placeholder="Maximum capacity"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Complete Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="4"
                    style={{
                      width: '100%',
                      padding: '0.875rem',
                      border: '2px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                    placeholder="Enter complete address with landmarks"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Details & Amenities */}
            {currentStep === 2 && (
              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: '#2d3748',
                  marginBottom: '2rem',
                  textAlign: 'center'
                }}>📝 Details & Amenities</h3>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Property Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows="6"
                    style={{
                      width: '100%',
                      padding: '0.875rem',
                      border: '2px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                    placeholder="Describe your property, its unique features, and what makes it special..."
                  />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '1rem'
                  }}>Available Amenities</label>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '0.75rem'
                  }}>
                    {availableAmenities.map((amenity) => (
                      <label
                        key={amenity}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '0.75rem',
                          border: formData.amenities.includes(amenity) ? '2px solid #38a169' : '2px solid #e2e8f0',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          backgroundColor: formData.amenities.includes(amenity) ? '#f0fdf4' : 'white'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={formData.amenities.includes(amenity)}
                          onChange={() => handleAmenityChange(amenity)}
                          style={{ 
                            marginRight: '0.5rem', 
                            accentColor: '#38a169',
                            transform: 'scale(1.2)'
                          }}
                        />
                        <span style={{
                          fontSize: '0.9rem',
                          fontWeight: formData.amenities.includes(amenity) ? '600' : '500',
                          color: formData.amenities.includes(amenity) ? '#2f855a' : '#4a5568'
                        }}>{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Images & Pricing */}
            {currentStep === 3 && (
              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: '#2d3748',
                  marginBottom: '2rem',
                  textAlign: 'center'
                }}>💰 Pricing & Images</h3>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#4a5568',
                      marginBottom: '0.5rem'
                    }}>Price per Day (₹) *</label>
                    <input
                      type="number"
                      name="pricePerDay"
                      value={formData.pricePerDay}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                      placeholder="Enter price per day"
                    />
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#4a5568',
                      marginBottom: '0.5rem'
                    }}>Commission Rate (%) *</label>
                    <select
                      name="commissionRate"
                      value={formData.commissionRate}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        backgroundColor: 'white'
                      }}
                    >
                      <option value="">Select commission rate</option>
                      <option value="10">10%</option>
                      <option value="15">15%</option>
                      <option value="20">20%</option>
                      <option value="25">25%</option>
                      <option value="30">30%</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '0.5rem'
                  }}>Property Images</label>
                  <div style={{
                    border: '2px dashed #cbd5e0',
                    borderRadius: '12px',
                    padding: '2rem',
                    textAlign: 'center',
                    background: '#f8fafc'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📷</div>
                    <p style={{
                      color: '#64748b',
                      marginBottom: '1rem',
                      fontSize: '1.1rem'
                    }}>
                      Drag and drop images here or click to upload
                    </p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{
                        display: 'none'
                      }}
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      style={{
                        background: '#38a169',
                        color: 'white',
                        padding: '0.75rem 2rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        display: 'inline-block',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.target.style.background = '#2f855a'}
                      onMouseOut={(e) => e.target.style.background = '#38a169'}
                    >
                      Choose Images
                    </label>
                    {formData.images.length > 0 && (
                      <p style={{
                        color: '#38a169',
                        marginTop: '1rem',
                        fontWeight: '600'
                      }}>
                        {formData.images.length} image(s) selected
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid #e2e8f0'
            }}>
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                style={{
                  background: currentStep === 1 ? '#e2e8f0' : '#f8fafc',
                  color: currentStep === 1 ? '#a0aec0' : '#4a5568',
                  border: '2px solid #e2e8f0',
                  padding: '0.875rem 2rem',
                  borderRadius: '8px',
                  cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
              >
                ← Previous
              </button>

              <div style={{
                display: 'flex',
                gap: '0.5rem'
              }}>
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: currentStep >= step ? '#38a169' : '#e2e8f0'
                    }}
                  ></div>
                ))}
              </div>

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  style={{
                    background: '#38a169',
                    color: 'white',
                    border: 'none',
                    padding: '0.875rem 2rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.background = '#2f855a'}
                  onMouseOut={(e) => e.target.style.background = '#38a169'}
                >
                  Next →
                </button>
              ) : (
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #38a169, #48bb78)',
                    color: 'white',
                    border: 'none',
                    padding: '0.875rem 2rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem',
                    boxShadow: '0 4px 15px rgba(56, 161, 105, 0.3)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(56, 161, 105, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 15px rgba(56, 161, 105, 0.3)';
                  }}
                >
                  🚀 Add Property
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPropertyPage;
