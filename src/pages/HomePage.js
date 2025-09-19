// src/pages/HomePage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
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
      if (userType === 'customer') {
        navigate('/login');
      } else if (userType === 'agent') {
        navigate('/agent/login');
      } else if (userType === 'owner') {
        navigate('/owner/login');
      }
    } else if (actionType === 'register') {
      if (userType === 'customer') {
        navigate('/register');
      } else if (userType === 'agent') {
        navigate('/agent/register');
      } else if (userType === 'owner') {
        navigate('/owner/register');
      }
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Navigation */}
      <nav style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '1rem 2rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            color: 'white',
            fontSize: '1.8rem',
            fontWeight: 'bold'
          }}>
            🎉 Eventify
          </div>
          
          <div style={{
            display: 'flex',
            gap: '1rem'
          }}>
            <button
              onClick={() => handleGetStarted('login')}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.3)',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
            >
              Login
            </button>
            <button
              onClick={() => handleGetStarted('register')}
              style={{
                background: 'white',
                color: '#667eea',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
        padding: '5rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            lineHeight: '1.2'
          }}>
            Make Your Events <span style={{ color: '#FFE066' }}>Unforgettable</span>
          </h1>
          
          <p style={{
            fontSize: '1.3rem',
            marginBottom: '2.5rem',
            opacity: '0.95',
            maxWidth: '600px',
            margin: '0 auto 2.5rem auto'
          }}>
            Book premium venues, connect with expert agents, and manage your events seamlessly. 
            From weddings to corporate events - we make it happen.
          </p>
          
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => navigate('/venues')}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.3)',
                padding: '1rem 2rem',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.3)';
                e.target.style.transform = 'translateY(-3px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.2)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Explore Venues
            </button>
            <button
              onClick={() => handleGetStarted('register')}
              style={{
                background: 'white',
                color: '#4facfe',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Join as Partner
            </button>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            marginTop: '4rem',
            maxWidth: '800px',
            margin: '4rem auto 0 auto'
          }}>
            {[
              { number: '10,000+', label: 'Happy Customers' },
              { number: '500+', label: 'Premium Venues' },
              { number: '50+', label: 'Cities Covered' },
              { number: '99%', label: 'Success Rate' }
            ].map((stat, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  marginBottom: '0.5rem'
                }}>{stat.number}</div>
                <div style={{
                  fontSize: '1rem',
                  opacity: '0.9'
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section style={{
        padding: '4rem 2rem',
        background: '#f8fafc'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            color: '#2d3748'
          }}>Perfect Venues for Every Occasion</h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#718096',
            marginBottom: '3rem'
          }}>Choose from our wide range of venues tailored for different events</p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { name: 'Weddings', icon: '💒', bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
              { name: 'Corporate Events', icon: '🏢', bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
              { name: 'Birthday Parties', icon: '🎂', bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
              { name: 'Conferences', icon: '📊', bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
              { name: 'Receptions', icon: '🥂', bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
              { name: 'Anniversaries', icon: '💕', bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' }
            ].map((event, index) => (
              <div
                key={index}
                onClick={() => navigate('/venues')}
                style={{
                  background: event.bg,
                  padding: '2rem',
                  borderRadius: '15px',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-5px) scale(1.02)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0) scale(1)'}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{event.icon}</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{event.name}</h3>
                <p style={{ opacity: '0.9' }}>Find the perfect venue for your special {event.name.toLowerCase()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{
        padding: '4rem 2rem',
        background: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            color: '#2d3748'
          }}>Why Choose Eventify?</h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#718096',
            marginBottom: '3rem'
          }}>We provide everything you need to make your events successful</p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { icon: '🏰', title: 'Premium Venues', desc: 'Discover handpicked premium venues for your special events with verified quality and service.' },
              { icon: '👥', title: 'Expert Agents', desc: 'Connect with experienced event agents who understand your needs and budget requirements.' },
              { icon: '💰', title: 'Best Prices', desc: 'Get competitive pricing with transparent billing and flexible payment options.' },
              { icon: '🛡️', title: 'Secure Booking', desc: 'Book with confidence using our secure payment gateway and verified venue partners.' },
              { icon: '📱', title: 'Easy Management', desc: 'Manage all your bookings, payments, and communications from one simple dashboard.' },
              { icon: '🎉', title: 'Event Success', desc: 'Make your events memorable with our comprehensive support and service network.' }
            ].map((feature, index) => (
              <div
                key={index}
                style={{
                  background: '#f7fafc',
                  padding: '2rem',
                  borderRadius: '12px',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  border: '1px solid #e2e8f0'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-5px)';
                  e.target.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '1rem', color: '#2d3748' }}>{feature.title}</h3>
                <p style={{ color: '#4a5568', lineHeight: '1.6' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '4rem 2rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '1rem'
          }}>Ready to Get Started?</h2>
          <p style={{
            fontSize: '1.2rem',
            marginBottom: '2rem',
            opacity: '0.9'
          }}>
            Join thousands of satisfied customers who trust Eventify for their special events
          </p>
          
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => navigate('/venues')}
              style={{
                background: 'white',
                color: '#667eea',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Book a Venue
            </button>
            <button
              onClick={() => handleGetStarted('register')}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.3)',
                padding: '1rem 2rem',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.3)';
                e.target.style.transform = 'translateY(-3px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.2)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Become a Partner
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#2d3748',
        color: 'white',
        padding: '3rem 2rem'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem'
          }}>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>🎉 Eventify</div>
              <p style={{ color: '#a0aec0' }}>Making every event memorable with premium venues and expert service.</p>
            </div>
            
            <div>
              <h3 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>For Customers</h3>
              <div style={{ color: '#a0aec0' }}>
                <p>Browse Venues</p>
                <p>Book Event</p>
                <p>My Bookings</p>
                <p>Support</p>
              </div>
            </div>
            
            <div>
              <h3 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>For Partners</h3>
              <div style={{ color: '#a0aec0' }}>
                <p style={{ cursor: 'pointer' }} onClick={() => navigate('/agent/register')}>Join as Agent</p>
                <p style={{ cursor: 'pointer' }} onClick={() => navigate('/owner/register')}>List Your Venue</p>
                <p>Partner Dashboard</p>
                <p>Resources</p>
              </div>
            </div>
            
            <div>
              <h3 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>Contact</h3>
              <div style={{ color: '#a0aec0' }}>
                <p>📞 +91-9876543210</p>
                <p>📧 support@eventify.com</p>
                <p>📍 Mumbai, India</p>
                <p>🕒 24/7 Support</p>
              </div>
            </div>
          </div>
          
          <div style={{
            borderTop: '1px solid #4a5568',
            paddingTop: '2rem',
            color: '#a0aec0'
          }}>
            <p>&copy; 2025 Eventify. All rights reserved. Making events memorable since 2025.</p>
          </div>
        </div>
      </footer>

      {/* User Type Selection Modal */}
      {showUserTypeModal && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '2rem',
            width: '90%',
            maxWidth: '400px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              textAlign: 'center',
              color: '#2d3748'
            }}>
              {actionType === 'login' ? 'Login as...' : 'Join as...'}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button
                onClick={() => handleUserTypeSelection('customer')}
                style={{
                  width: '100%',
                  padding: '1rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '8px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#4299e1';
                  e.target.style.background = '#ebf8ff';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.background = 'white';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ fontSize: '2rem', marginRight: '1rem' }}>👤</div>
                  <div>
                    <h4 style={{ fontWeight: 'bold', color: '#2d3748' }}>Customer</h4>
                    <p style={{ fontSize: '0.9rem', color: '#718096', margin: '0' }}>Book venues for your events</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleUserTypeSelection('agent')}
                style={{
                  width: '100%',
                  padding: '1rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '8px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#805ad5';
                  e.target.style.background = '#faf5ff';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.background = 'white';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ fontSize: '2rem', marginRight: '1rem' }}>👥</div>
                  <div>
                    <h4 style={{ fontWeight: 'bold', color: '#2d3748' }}>Agent</h4>
                    <p style={{ fontSize: '0.9rem', color: '#718096', margin: '0' }}>Help customers find perfect venues</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleUserTypeSelection('owner')}
                style={{
                  width: '100%',
                  padding: '1rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '8px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#38a169';
                  e.target.style.background = '#f0fff4';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.background = 'white';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ fontSize: '2rem', marginRight: '1rem' }}>🏢</div>
                  <div>
                    <h4 style={{ fontWeight: 'bold', color: '#2d3748' }}>Property Owner</h4>
                    <p style={{ fontSize: '0.9rem', color: '#718096', margin: '0' }}>List and manage your venues</p>
                  </div>
                </div>
              </button>
            </div>
            
            <button
              onClick={() => setShowUserTypeModal(false)}
              style={{
                width: '100%',
                marginTop: '1.5rem',
                padding: '0.75rem',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                background: 'white',
                cursor: 'pointer',
                color: '#718096'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
