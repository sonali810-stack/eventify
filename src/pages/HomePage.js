// src/pages/HomePage.js (Complete Version with All Sections)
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
      if (userType === 'agent') {
        navigate('/agent/login');
      } else if (userType === 'owner') {
        navigate('/owner/login');
      }
    } else if (actionType === 'register') {
      if (userType === 'agent') {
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
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        padding: '1rem 2rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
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
                background: 'rgba(255,255,255,0.15)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.3)',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.95rem',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.25)';
                e.target.style.transform = 'translateY(-1px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.15)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Login
            </button>
            <button
              onClick={() => handleGetStarted('register')}
              style={{
                background: 'white',
                color: '#1e3a8a',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.95rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
              }}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
        padding: '6rem 2rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: `
            radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(99, 102, 241, 0.05) 0%, transparent 50%)
          `,
          zIndex: '0'
        }}></div>
        
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: '1'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            marginBottom: '1.5rem',
            lineHeight: '1.2',
            color: '#1e293b'
          }}>
            Professional Event Management <span style={{ 
              background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Platform</span>
          </h1>
          
          <p style={{
            fontSize: '1.3rem',
            marginBottom: '2.5rem',
            color: '#64748b',
            maxWidth: '700px',
            margin: '0 auto 2.5rem auto',
            lineHeight: '1.6'
          }}>
            Connect property owners with expert agents to manage premium venues and events seamlessly. 
            Built for professionals, by professionals.
          </p>
          
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => handleGetStarted('register')}
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
                color: 'white',
                border: 'none',
                padding: '1rem 2.5rem',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 8px 30px rgba(59, 130, 246, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 20px rgba(59, 130, 246, 0.3)';
              }}
            >
              Join as Professional
            </button>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '3rem',
            marginTop: '5rem',
            maxWidth: '800px',
            margin: '5rem auto 0 auto'
          }}>
            {[
              { number: '500+', label: 'Premium Venues' },
              { number: '100+', label: 'Expert Agents' },
              { number: '50+', label: 'Cities Covered' },
              { number: '99%', label: 'Success Rate' }
            ].map((stat, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: '800',
                  marginBottom: '0.5rem',
                  background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>{stat.number}</div>
                <div style={{
                  fontSize: '1rem',
                  color: '#64748b',
                  fontWeight: '600'
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Types */}
      <section style={{
        padding: '5rem 2rem',
        background: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '1rem',
            color: '#1e293b'
          }}>Join Our Professional Network</h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#64748b',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem auto'
          }}>Choose your role and start managing events professionally</p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            {/* Agent Card */}
            <div
              onClick={() => handleGetStarted('register')}
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                padding: '3rem',
                borderRadius: '20px',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 30px rgba(139, 92, 246, 0.3)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-8px) scale(1.02)';
                e.target.style.boxShadow = '0 15px 50px rgba(139, 92, 246, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 8px 30px rgba(139, 92, 246, 0.3)';
              }}
            >
              {/* Background decoration */}
              <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '100px',
                height: '100px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                zIndex: '0'
              }}></div>
              
              <div style={{ position: 'relative', zIndex: '1' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>👥</div>
                <h3 style={{ 
                  fontSize: '2rem', 
                  fontWeight: '700', 
                  marginBottom: '1rem',
                  margin: '0 0 1rem 0'
                }}>Agent</h3>
                <p style={{ 
                  opacity: '0.95',
                  fontSize: '1.1rem',
                  lineHeight: '1.6',
                  margin: '0 0 2rem 0'
                }}>Help property owners manage their venues, connect with customers, and earn commissions from successful bookings.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem' }}>
                  <div>• Manage multiple properties</div>
                  <div>• Earn commission from bookings</div>
                  <div>• Professional dashboard</div>
                  <div>• Direct owner connection</div>
                </div>
                
                <div style={{
                  marginTop: '2rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  fontWeight: '700',
                  fontSize: '1rem'
                }}>
                  Join as Agent
                  <span style={{ 
                    marginLeft: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}>→</span>
                </div>
              </div>
            </div>

            {/* Owner Card */}
            <div
              onClick={() => handleGetStarted('register')}
              style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                padding: '3rem',
                borderRadius: '20px',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 30px rgba(16, 185, 129, 0.3)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-8px) scale(1.02)';
                e.target.style.boxShadow = '0 15px 50px rgba(16, 185, 129, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 8px 30px rgba(16, 185, 129, 0.3)';
              }}
            >
              {/* Background decoration */}
              <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '100px',
                height: '100px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                zIndex: '0'
              }}></div>
              
              <div style={{ position: 'relative', zIndex: '1' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🏢</div>
                <h3 style={{ 
                  fontSize: '2rem', 
                  fontWeight: '700', 
                  marginBottom: '1rem',
                  margin: '0 0 1rem 0'
                }}>Property Owner</h3>
                <p style={{ 
                  opacity: '0.95',
                  fontSize: '1.1rem',
                  lineHeight: '1.6',
                  margin: '0 0 2rem 0'
                }}>List your premium venues, manage agents, handle bookings, and maximize your property revenue with our platform.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem' }}>
                  <div>• List multiple properties</div>
                  <div>• Manage agent network</div>
                  <div>• Track revenue & bookings</div>
                  <div>• Secure payments</div>
                </div>
                
                <div style={{
                  marginTop: '2rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  fontWeight: '700',
                  fontSize: '1rem'
                }}>
                  Join as Owner
                  <span style={{ 
                    marginLeft: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}>→</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{
        padding: '5rem 2rem',
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '1rem',
            color: '#1e293b'
          }}>Why Choose Eventify?</h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#64748b',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem auto'
          }}>Professional tools and features designed for the event management industry</p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { icon: '🏰', title: 'Premium Venues', desc: 'Curated collection of high-quality venues for professional events and occasions.', color: '#3b82f6' },
              { icon: '👥', title: 'Agent Network', desc: 'Connect with experienced agents who understand the event management business.', color: '#10b981' },
              { icon: '💰', title: 'Revenue Management', desc: 'Track earnings, manage payments, and optimize pricing with detailed analytics.', color: '#f59e0b' },
              { icon: '🛡️', title: 'Secure Platform', desc: 'Enterprise-grade security with verified partners and secure payment processing.', color: '#ef4444' },
              { icon: '📊', title: 'Analytics Dashboard', desc: 'Comprehensive insights into bookings, revenue, and business performance.', color: '#8b5cf6' },
              { icon: '🤝', title: 'Professional Support', desc: 'Dedicated support team to help you succeed in the event management business.', color: '#ec4899' }
            ].map((feature, index) => (
              <div
                key={index}
                style={{
                  background: 'white',
                  padding: '2.5rem',
                  borderRadius: '16px',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-8px)';
                  e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
                }}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  margin: '0 auto 1.5rem auto',
                  boxShadow: `0 10px 30px ${feature.color}33`
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ 
                  fontSize: '1.3rem', 
                  fontWeight: '700', 
                  marginBottom: '1rem', 
                  color: '#1e293b' 
                }}>{feature.title}</h3>
                <p style={{ 
                  color: '#64748b', 
                  lineHeight: '1.6',
                  fontSize: '1rem'
                }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '5rem 2rem',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        color: 'white',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-10%',
          width: '120%',
          height: '200%',
          background: `
            radial-gradient(circle at 30% 40%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 70% 60%, rgba(255,255,255,0.05) 0%, transparent 50%)
          `,
          zIndex: '0'
        }}></div>
        
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
          zIndex: '1'
        }}>
          <h2 style={{
            fontSize: '2.8rem',
            fontWeight: '800',
            marginBottom: '1.5rem'
          }}>Ready to Join Our Network?</h2>
          <p style={{
            fontSize: '1.3rem',
            marginBottom: '2.5rem',
            opacity: '0.95',
            lineHeight: '1.6'
          }}>
            Join hundreds of property owners and agents who trust Eventify for their business success
          </p>
          
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => handleGetStarted('register')}
              style={{
                background: 'white',
                color: '#1e40af',
                border: 'none',
                padding: '1rem 2.5rem',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
              }}
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#1e293b',
        color: 'white',
        padding: '4rem 2rem 2rem 2rem'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '3rem',
            marginBottom: '3rem',
            textAlign: 'left'
          }}>
            <div>
              <div style={{ 
                fontSize: '1.8rem', 
                fontWeight: 'bold', 
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>🎉 Eventify</div>
              <p style={{ color: '#94a3b8', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                Professional event management platform connecting property owners with expert agents.
              </p>
            </div>
            
            <div>
              <h3 style={{ fontWeight: '700', marginBottom: '1rem', color: 'white' }}>For Agents</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <button 
                  onClick={() => navigate('/agent/register')} 
                  style={{ 
                    color: '#94a3b8', 
                    background: 'none', 
                    border: 'none', 
                    textAlign: 'left', 
                    cursor: 'pointer',
                    fontSize: '1rem',
                    padding: '0',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.color = '#3b82f6'}
                  onMouseOut={(e) => e.target.style.color = '#94a3b8'}
                >Join as Agent</button>
                <button 
                  onClick={() => navigate('/agent/login')} 
                  style={{ 
                    color: '#94a3b8', 
                    background: 'none', 
                    border: 'none', 
                    textAlign: 'left', 
                    cursor: 'pointer',
                    fontSize: '1rem',
                    padding: '0',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.color = '#3b82f6'}
                  onMouseOut={(e) => e.target.style.color = '#94a3b8'}
                >Agent Login</button>
              </div>
            </div>
            
            <div>
              <h3 style={{ fontWeight: '700', marginBottom: '1rem', color: 'white' }}>For Property Owners</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <button 
                  onClick={() => navigate('/owner/register')} 
                  style={{ 
                    color: '#94a3b8', 
                    background: 'none', 
                    border: 'none', 
                    textAlign: 'left', 
                    cursor: 'pointer',
                    fontSize: '1rem',
                    padding: '0',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.color = '#3b82f6'}
                  onMouseOut={(e) => e.target.style.color = '#94a3b8'}
                >List Your Property</button>
                <button 
                  onClick={() => navigate('/owner/login')} 
                  style={{ 
                    color: '#94a3b8', 
                    background: 'none', 
                    border: 'none', 
                    textAlign: 'left', 
                    cursor: 'pointer',
                    fontSize: '1rem',
                    padding: '0',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.color = '#3b82f6'}
                  onMouseOut={(e) => e.target.style.color = '#94a3b8'}
                >Owner Login</button>
              </div>
            </div>
            
            <div>
              <h3 style={{ fontWeight: '700', marginBottom: '1rem', color: 'white' }}>Contact</h3>
              <div style={{ color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{ margin: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>📞 +91-9876543210</p>
                <p style={{ margin: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>📧 support@eventify.com</p>
                <p style={{ margin: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>📍 Mumbai, India</p>
                <p style={{ margin: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🕒 24/7 Support</p>
              </div>
            </div>
          </div>
          
          <div style={{
            borderTop: '1px solid #334155',
            paddingTop: '2rem',
            color: '#94a3b8',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0' }}>&copy; 2025 Eventify. All rights reserved. Professional event management platform.</p>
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
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000',
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2.5rem',
            width: '90%',
            maxWidth: '450px',
            boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
          }}>
            <h3 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              textAlign: 'center',
              color: '#1e293b'
            }}>
              {actionType === 'login' ? 'Login as...' : 'Join as...'}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button
                onClick={() => handleUserTypeSelection('agent')}
                style={{
                  width: '100%',
                  padding: '1.5rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#8b5cf6';
                  e.target.style.background = '#faf5ff';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.background = 'white';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    fontSize: '2.5rem', 
                    marginRight: '1.5rem',
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>👥</div>
                  <div>
                    <h4 style={{ fontWeight: '700', color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>Agent</h4>
                    <p style={{ fontSize: '0.95rem', color: '#64748b', margin: '0' }}>Help property owners manage venues</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleUserTypeSelection('owner')}
                style={{
                  width: '100%',
                  padding: '1.5rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  background: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#10b981';
                  e.target.style.background = '#f0fdf4';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.background = 'white';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    fontSize: '2.5rem', 
                    marginRight: '1.5rem',
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>🏢</div>
                  <div>
                    <h4 style={{ fontWeight: '700', color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>Property Owner</h4>
                    <p style={{ fontSize: '0.95rem', color: '#64748b', margin: '0' }}>List and manage your venues</p>
                  </div>
                </div>
              </button>
            </div>
            
            <button
              onClick={() => setShowUserTypeModal(false)}
              style={{
                width: '100%',
                marginTop: '1.5rem',
                padding: '1rem',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                background: '#f8fafc',
                cursor: 'pointer',
                color: '#64748b',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.background = '#f1f5f9'}
              onMouseOut={(e) => e.target.style.background = '#f8fafc'}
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
