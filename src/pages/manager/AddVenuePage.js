// src/pages/manager/AddVenuePage.js (with proper CSS styling)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddVenuePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    venueName: '',
    venueType: '',
    location: '',
    address: '',
    capacity: '',
    pricePerDay: '',
    description: '',
    amenities: [],
    contactPerson: '',
    contactPhone: '',
    contactEmail: '',
    availableFrom: '',
    availableTo: '',
    ownerApproval: 'pending'
  });

  const [images, setImages] = useState([]);
  const [dragActive, setDragActive] = useState(false);

  const venueTypes = [
    'Wedding Hall',
    'Banquet Hall',
    'Conference Center',
    'Resort',
    'Garden',
    'Hotel',
    'Restaurant',
    'Rooftop',
    'Beach Resort',
    'Heritage Property',
    'Community Hall',
    'Farmhouse'
  ];

  const amenityOptions = [
    'Air Conditioning',
    'Parking',
    'WiFi',
    'Sound System',
    'Stage',
    'Dance Floor',
    'Kitchen',
    'Bar',
    'Swimming Pool',
    'Garden',
    'Photography Area',
    'Bridal Room',
    'Security',
    'Valet Service',
    'Catering Service',
    'Decoration Service',
    'DJ Setup',
    'Lighting System',
    'Green Area',
    'Kids Play Area'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    const newImages = imageFiles.map(file => ({
      file,
      url: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9)
    }));
    
    setImages(prev => [...prev, ...newImages].slice(0, 12)); // Max 12 images for agents
  };

  const removeImage = (imageId) => {
    setImages(prev => {
      const updated = prev.filter(img => img.id !== imageId);
      const removed = prev.find(img => img.id === imageId);
      if (removed) {
        URL.revokeObjectURL(removed.url);
      }
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Venue Data:', formData);
    console.log('Images:', images);
    alert('Venue submitted for owner approval! You will be notified once approved.');
    navigate('/agent/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f3e7ff 0%, #e0c3fc 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        background: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 0'
          }}>
            <div>
              <h1 style={{
                fontSize: '1.8rem',
                fontWeight: 'bold',
                color: '#2d3748',
                margin: '0 0 0.25rem 0'
              }}>Add New Venue</h1>
              <p style={{
                color: '#718096',
                margin: '0'
              }}>Submit venue for owner approval</p>
            </div>
            <button
              onClick={() => navigate('/agent/dashboard')}
              style={{
                color: '#805ad5',
                background: 'none',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.color = '#6b46c1'}
              onMouseOut={(e) => e.target.style.color = '#805ad5'}
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '2rem'
      }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Approval Status Notice */}
          <div style={{
            background: '#fef5e7',
            border: '1px solid #f6ad55',
            borderRadius: '12px',
            padding: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>⚠️</span>
              <p style={{
                color: '#c05621',
                fontWeight: '600',
                margin: '0'
              }}>This venue will be submitted to the property owner for approval before going live.</p>
            </div>
          </div>

          {/* Basic Information */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            padding: '1.5rem'
          }}>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#805ad5'
            }}>Venue Information</h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Venue Name *
                </label>
                <input
                  type="text"
                  name="venueName"
                  value={formData.venueName}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  placeholder="Enter venue name"
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Venue Type *
                </label>
                <select
                  name="venueType"
                  value={formData.venueType}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                >
                  <option value="">Select venue type</option>
                  {venueTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Location (City) *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  placeholder="Enter city name"
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Capacity (Guests) *
                </label>
                <input
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  required
                  min="1"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  placeholder="Enter maximum capacity"
                />
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>
                Suggested Price per Day (₹) *
              </label>
              <input
                type="number"
                name="pricePerDay"
                value={formData.pricePerDay}
                onChange={handleInputChange}
                required
                min="1"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                placeholder="Suggest price per day (owner will approve)"
              />
              <p style={{
                fontSize: '0.8rem',
                color: '#a0aec0',
                margin: '0.25rem 0 0 0'
              }}>Note: Final pricing will be set by the property owner</p>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>
                Complete Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                rows="3"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  resize: 'vertical',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                placeholder="Enter complete address with landmarks"
              ></textarea>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>
                Venue Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows="4"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  resize: 'vertical',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                placeholder="Describe the venue, its unique features, ambiance, and what makes it special for events..."
              ></textarea>
            </div>
          </div>

          {/* Venue Images */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            padding: '1.5rem'
          }}>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#805ad5'
            }}>Venue Images</h3>
            
            {/* Image Upload Area */}
            <div 
              style={{
                border: `2px dashed ${dragActive ? '#805ad5' : '#e2e8f0'}`,
                background: dragActive ? '#f3e7ff' : 'white',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => document.getElementById('venue-image-upload').click()}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🖼️</div>
              <div>
                <span style={{
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: '#2d3748',
                  display: 'block',
                  marginBottom: '0.5rem'
                }}>
                  Upload high-quality venue images
                </span>
                <input 
                  id="venue-image-upload" 
                  name="venue-image-upload" 
                  type="file" 
                  style={{ display: 'none' }} 
                  multiple 
                  accept="image/*"
                  onChange={handleFileInput}
                />
                <p style={{
                  fontSize: '0.9rem',
                  color: '#a0aec0',
                  margin: '0.25rem 0'
                }}>PNG, JPG, JPEG up to 5MB each (Max 12 images)</p>
                <p style={{
                  fontSize: '0.9rem',
                  color: '#805ad5',
                  margin: '0.25rem 0'
                }}>Include exterior, interior, stage, seating arrangements, and unique features</p>
              </div>
            </div>

            {/* Image Preview Grid */}
            {images.length > 0 && (
              <div style={{ marginTop: '1.5rem' }}>
                <h4 style={{
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.75rem'
                }}>Uploaded Images ({images.length}/12)</h4>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '1rem'
                }}>
                  {images.map((image, index) => (
                    <div key={image.id} style={{ position: 'relative' }}>
                      <img
                        src={image.url}
                        alt={`Venue ${index + 1}`}
                        style={{
                          width: '100%',
                          height: '120px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          border: '1px solid #e2e8f0'
                        }}
                      />
                      <div style={{
                        position: 'absolute',
                        top: '0.5rem',
                        left: '0.5rem',
                        background: '#805ad5',
                        color: 'white',
                        fontSize: '0.8rem',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px'
                      }}>
                        {index + 1}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeImage(image.id)}
                        style={{
                          position: 'absolute',
                          top: '-0.5rem',
                          right: '-0.5rem',
                          background: '#e53e3e',
                          color: 'white',
                          border: 'none',
                          borderRadius: '50%',
                          width: '1.5rem',
                          height: '1.5rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.8rem',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#c53030'}
                        onMouseOut={(e) => e.target.style.background = '#e53e3e'}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <p style={{
                  fontSize: '0.8rem',
                  color: '#a0aec0',
                  margin: '0.5rem 0 0 0'
                }}>Tip: First image will be used as the main venue photo</p>
              </div>
            )}
          </div>

          {/* Amenities & Features */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            padding: '1.5rem'
          }}>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#805ad5'
            }}>Available Amenities</h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '0.75rem'
            }}>
              {amenityOptions.map((amenity) => (
                <label
                  key={amenity}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.5rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.background = '#f7fafc'}
                  onMouseOut={(e) => e.target.style.background = 'transparent'}
                >
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    style={{
                      marginRight: '0.5rem',
                      accentColor: '#805ad5'
                    }}
                  />
                  <span style={{
                    fontSize: '0.9rem',
                    color: '#4a5568'
                  }}>{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            padding: '1.5rem'
          }}>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#805ad5'
            }}>Venue Contact Information</h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Contact Person *
                </label>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  placeholder="Venue manager/contact person"
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  placeholder="Contact phone number"
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  placeholder="Contact email address"
                />
              </div>
            </div>
          </div>

          {/* Availability */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            padding: '1.5rem'
          }}>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#805ad5'
            }}>Venue Availability</h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Available From
                </label>
                <input
                  type="date"
                  name="availableFrom"
                  value={formData.availableFrom}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '0.5rem'
                }}>
                  Available To
                </label>
                <input
                  type="date"
                  name="availableTo"
                  value={formData.availableTo}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
            </div>

            <div style={{
              marginTop: '1rem',
              background: '#f7fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '1rem'
            }}>
              <h4 style={{
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '0.5rem'
              }}>Additional Notes</h4>
              <textarea
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  resize: 'vertical',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#805ad5'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                rows="3"
                placeholder="Any special instructions, booking policies, or additional information for the venue..."
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '1rem'
          }}>
            <button
              type="button"
              onClick={() => navigate('/agent/dashboard')}
              style={{
                padding: '0.75rem 1.5rem',
                border: '1px solid #e2e8f0',
                color: '#4a5568',
                borderRadius: '8px',
                background: 'white',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.background = '#f7fafc'}
              onMouseOut={(e) => e.target.style.background = 'white'}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: '0.75rem 1.5rem',
                background: '#805ad5',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#6b46c1';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = '#805ad5';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Submit for Approval
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVenuePage;
