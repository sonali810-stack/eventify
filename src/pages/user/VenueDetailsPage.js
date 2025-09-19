import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Star, 
  Wifi, 
  Car, 
  Utensils, 
  Music,
  Calendar,
  Phone,
  Mail,
  Clock
} from 'lucide-react';

const VenueDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [venue, setVenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    // Mock venue data based on ID
    const mockVenues = {
      1: {
        id: 1,
        name: "Grand Ballroom Palace",
        location: "Mumbai, Maharashtra",
        price: 50000,
        capacity: 500,
        rating: 4.8,
        reviews: 156,
        description: "Experience luxury and elegance at Grand Ballroom Palace. This stunning venue offers a perfect blend of traditional architecture and modern amenities. With its grand chandeliers, marble floors, and spacious layout, it's ideal for weddings, corporate events, and special celebrations.",
        images: [
          "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop"
        ],
        amenities: [
          { icon: Wifi, name: "Free WiFi" },
          { icon: Car, name: "Parking Available" },
          { icon: Utensils, name: "Catering Service" },
          { icon: Music, name: "Sound System" }
        ],
        eventTypes: ["Wedding", "Corporate Event", "Party", "Reception"],
        contact: {
          phone: "+91 98765 43210",
          email: "info@grandballroom.com"
        },
        policies: [
          "Advance booking required",
          "50% advance payment needed",
          "Cancellation 7 days prior",
          "No outside alcohol allowed"
        ]
      },
      2: {
        id: 2,
        name: "Sunset Garden Resort",
        location: "Goa",
        price: 30000,
        capacity: 200,
        rating: 4.5,
        reviews: 89,
        description: "Nestled amidst lush greenery, Sunset Garden Resort offers a tranquil escape for your special events. With beautiful gardens, outdoor spaces, and stunning sunset views, it's perfect for intimate gatherings and destination events.",
        images: [
          "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop"
        ],
        amenities: [
          { icon: Wifi, name: "Free WiFi" },
          { icon: Car, name: "Valet Parking" },
          { icon: Utensils, name: "Multi-cuisine Restaurant" },
          { icon: Music, name: "Live Music Setup" }
        ],
        eventTypes: ["Wedding", "Anniversary", "Birthday Party", "Corporate Retreat"],
        contact: {
          phone: "+91 98765 43211",
          email: "info@sunsetgarden.com"
        },
        policies: [
          "Outdoor events weather dependent",
          "30% advance payment",
          "Flexible cancellation policy",
          "Pet-friendly venue"
        ]
      },
      3: {
        id: 3,
        name: "Corporate Hub Convention Center",
        location: "Delhi, India",
        price: 75000,
        capacity: 1000,
        rating: 4.7,
        reviews: 234,
        description: "State-of-the-art convention center designed for large-scale corporate events, conferences, and exhibitions. Equipped with modern technology, flexible seating arrangements, and professional services to ensure your business event is a success.",
        images: [
          "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop"
        ],
        amenities: [
          { icon: Wifi, name: "High-speed WiFi" },
          { icon: Car, name: "Multi-level Parking" },
          { icon: Utensils, name: "Business Catering" },
          { icon: Music, name: "AV Equipment" }
        ],
        eventTypes: ["Conference", "Corporate Event", "Exhibition", "Seminar"],
        contact: {
          phone: "+91 98765 43212",
          email: "info@corporatehub.com"
        },
        policies: [
          "Professional events only",
          "Technical support included",
          "Flexible payment terms",
          "24/7 security"
        ]
      }
    };

    // Simulate API call
    setTimeout(() => {
      const venueData = mockVenues[parseInt(id)];
      setVenue(venueData);
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#f8fafc'
      }}>
        <div style={{
          background: 'white',
          padding: '2rem 3rem',
          borderRadius: '1rem',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
          fontSize: '1.2rem',
          color: '#64748b'
        }}>
          Loading venue details...
        </div>
      </div>
    );
  }

  if (!venue) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#f8fafc'
      }}>
        <div style={{
          background: 'white',
          padding: '3rem',
          borderRadius: '1rem',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
          textAlign: 'center'
        }}>
          <h2 style={{ color: '#ef4444', marginBottom: '1rem' }}>Venue Not Found</h2>
          <Link 
            to="/venues"
            style={{
              background: '#667eea',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600'
            }}
          >
            Back to Venues
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* Navigation */}
      <div style={{ 
        background: 'white', 
        borderBottom: '1px solid #e2e8f0',
        padding: '1rem 0'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <Link 
            to="/venues"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#667eea',
              textDecoration: 'none',
              fontSize: '1.1rem',
              fontWeight: '500'
            }}
          >
            <ArrowLeft size={20} />
            Back to Venues
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '1rem'
          }}>
            <div>
              <h1 style={{
                fontSize: '3rem',
                fontWeight: 'bold',
                color: '#1e293b',
                margin: '0 0 0.5rem 0',
                lineHeight: '1.2'
              }}>
                {venue.name}
              </h1>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '0.5rem'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#64748b',
                  fontSize: '1.1rem'
                }}>
                  <MapPin size={20} />
                  <span>{venue.location}</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  color: '#f59e0b'
                }}>
                  <Star size={20} fill="currentColor" />
                  <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>
                    {venue.rating}
                  </span>
                  <span style={{ color: '#64748b', fontSize: '1rem' }}>
                    ({venue.reviews} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Price Card */}
            <div style={{
              background: 'white',
              padding: '1.5rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
              textAlign: 'center',
              minWidth: '200px'
            }}>
              <div style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                Starting from
              </div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '1rem'
              }}>
                ₹{venue.price.toLocaleString()}
              </div>
              
              {/* Book Now Button */}
              {user ? (
                <button style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '0.75rem',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  width: '100%',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                }}>
                  Book Now
                </button>
              ) : (
                <Link 
                  to="/login"
                  style={{
                    display: 'block',
                    background: '#94a3b8',
                    color: 'white',
                    padding: '1rem 2rem',
                    borderRadius: '0.75rem',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}
                >
                  Login to Book
                </Link>
              )}
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                justifyContent: 'center',
                marginTop: '0.75rem',
                color: '#0369a1',
                fontSize: '0.95rem'
              }}>
                <Users size={16} />
                <span>Up to {venue.capacity.toLocaleString()} guests</span>
              </div>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr',
            gap: '1rem',
            height: '400px'
          }}>
            {/* Main Image */}
            <div 
              style={{
                borderRadius: '1rem',
                overflow: 'hidden',
                cursor: 'pointer'
              }}
              onClick={() => setSelectedImage(0)}
            >
              <img
                src={venue.images[0]}
                alt={venue.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
            
            {/* Side Images */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {venue.images.slice(1, 3).map((image, index) => (
                <div 
                  key={index + 1}
                  style={{
                    borderRadius: '1rem',
                    overflow: 'hidden',
                    height: '100%',
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedImage(index + 1)}
                >
                  <img
                    src={image}
                    alt={`${venue.name} ${index + 2}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '3rem'
        }}>
          {/* Main Content */}
          <div>
            {/* Description */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
              marginBottom: '2rem'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '1rem'
              }}>
                About This Venue
              </h2>
              <p style={{
                color: '#64748b',
                fontSize: '1.1rem',
                lineHeight: '1.7'
              }}>
                {venue.description}
              </p>
            </div>

            {/* Amenities */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
              marginBottom: '2rem'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '1.5rem'
              }}>
                Amenities & Features
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem'
              }}>
                {venue.amenities.map((amenity, index) => (
                  <div 
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem',
                      background: '#f8fafc',
                      borderRadius: '0.5rem'
                    }}
                  >
                    <amenity.icon size={20} style={{ color: '#667eea' }} />
                    <span style={{ color: '#1e293b', fontWeight: '500' }}>
                      {amenity.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Event Types */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '1.5rem'
              }}>
                Perfect For
              </h2>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {venue.eventTypes.map((type, index) => (
                  <span 
                    key={index}
                    style={{
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      color: 'white',
                      padding: '0.5rem 1rem',
                      borderRadius: '0.75rem',
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Contact Info */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
              marginBottom: '2rem'
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '1.5rem'
              }}>
                Contact Information
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#64748b'
                }}>
                  <Phone size={18} style={{ color: '#667eea' }} />
                  <span>{venue.contact.phone}</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#64748b'
                }}>
                  <Mail size={18} style={{ color: '#667eea' }} />
                  <span>{venue.contact.email}</span>
                </div>
              </div>
            </div>

            {/* Policies */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '1.5rem'
              }}>
                Policies & Terms
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {venue.policies.map((policy, index) => (
                  <div 
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                      color: '#64748b'
                    }}
                  >
                    <div style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: '#667eea',
                      marginTop: '0.5rem'
                    }} />
                    <span>{policy}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDetailsPage;
