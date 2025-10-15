// src/pages/LandingPage.js (Updated with 3D Animations & Single Auth Navigation)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState({
    events: 0,
    clients: 0,
    venues: 0
  });

  // Diverse event images - clubs, concerts, farmhouses, house parties, weddings, banquets
  const eventImages = [
    {
      url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      title: 'Live Concerts',
      description: 'Professional staging and production'
    },
    {
      url: 'https://www.thetimes.com/imageserver/image/%2Fmethode%2Ftimes%2Fprod%2Fweb%2Fbin%2F322a3f92-1a85-4df7-aafb-7ec927249948.jpg?crop=4999%2C2812%2C0%2C0',
      title: 'Nightclub Events',
      description: 'Exclusive club experiences'
    },
    {
      url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      title: 'Wedding Celebrations',
      description: 'Elegant wedding ceremonies'
    },
    {
      url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      title: 'Farmhouse Parties',
      description: 'Rustic outdoor celebrations'
    },
    {
      url: 'https://offloadmedia.feverup.com/secretsanfrancisco.com/wp-content/uploads/2023/05/13022523/1015-folsom-1024x683.jpg',
      title: 'House Parties',
      description: 'Intimate home celebrations'
    },
    {
      url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      title: 'Banquet Halls',
      description: 'Grand reception venues'
    }
  ];

  // Auto-scroll carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % eventImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [eventImages.length]);

  // Animate numbers
  useEffect(() => {
    const animateNumbers = () => {
      const targets = { events: 5000, clients: 500, venues: 200 };
      const duration = 2500;
      const steps = 60;
      const stepTime = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setAnimatedNumbers({
          events: Math.floor(targets.events * progress),
          clients: Math.floor(targets.clients * progress),
          venues: Math.floor(targets.venues * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setAnimatedNumbers(targets);
        }
      }, stepTime);
    };

    const delay = setTimeout(animateNumbers, 2000);
    return () => clearTimeout(delay);
  }, []);

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a1e',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      color: 'white',
      position: 'relative'
    }}>
      {/* Navigation Header with Updated Login Button */}
      <header style={{
        position: 'fixed',
        top: '0',
        left: '0',
        right: '0',
        zIndex: '1000',
        background: isScrolled ? 'rgba(10, 10, 30, 0.95)' : 'rgba(10, 10, 30, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(74, 144, 226, 0.2)',
        transition: 'all 0.4s ease'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '80px'
        }}>
          {/* Logo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{
              width: '45px',
              height: '45px',
              background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 25px rgba(74, 144, 226, 0.3)'
            }}>
              <span style={{ 
                color: 'white', 
                fontSize: '1.6rem', 
                fontWeight: '700'
              }}>E</span>
            </div>
            <div>
              <h1 style={{
                fontSize: '1.8rem',
                fontWeight: '700',
                color: 'white',
                margin: '0'
              }}>Eventify</h1>
              <p style={{
                fontSize: '0.7rem',
                color: '#4A90E2',
                margin: '0',
                fontWeight: '500',
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>Media Server for all Events</p>
            </div>
          </div>

          {/* Navigation with Fixed Links */}
          <nav style={{
            display: 'flex',
            gap: '3rem',
            alignItems: 'center'
          }}>
            {[
              { name: 'Home', action: () => scrollToSection('home') },
              { name: 'About Us', action: () => scrollToSection('about') },
              { name: 'Services', action: () => scrollToSection('services') },
              { name: 'Contact Us', action: () => scrollToSection('contact') }
            ].map((item) => (
              <button
                key={item.name}
                onClick={item.action}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255,255,255,0.8)',
                  textDecoration: 'none',
                  fontWeight: '500',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#4A90E2';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'rgba(255,255,255,0.8)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                {item.name}
              </button>
            ))}
            
            {/* Updated Single Login/Register Button */}
            <button
              onClick={() => navigate('/auth')}
              style={{
                background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(74, 144, 226, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(74, 144, 226, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(74, 144, 226, 0.3)';
              }}
            >
              Login / Register
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" style={{
        paddingTop: '80px',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Background Image Carousel */}
        {eventImages.map((image, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: '0',
              left: '0',
              width: '100%',
              height: '100%',
              backgroundImage: `url(${image.url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: index === currentImageIndex ? 1 : 0,
              transition: 'opacity 2s ease-in-out'
            }}
          >
            <div style={{
              position: 'absolute',
              inset: '0',
              background: 'linear-gradient(135deg, rgba(10, 10, 30, 0.7) 0%, rgba(74, 144, 226, 0.3) 100%)'
            }} />
          </div>
        ))}

        {/* Centered Content Overlay */}
        <div style={{
          position: 'relative',
          zIndex: '2',
          textAlign: 'center',
          maxWidth: '900px',
          padding: '0 2rem'
        }}>
          <p style={{
            fontSize: '1.8rem',
            fontWeight: '400',
            color: 'white',
            margin: '0 0 3rem 0',
            lineHeight: '1.5',
            textShadow: '0 2px 15px rgba(0,0,0,0.7)',
            letterSpacing: '0.02em'
          }}>
            Your ultimate event management platform connecting premium venues with professional planners. 
            From intimate house parties to grand weddings, we bring every celebration to life.
          </p>
        </div>

        {/* Image Indicators */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '0.75rem',
          zIndex: '3'
        }}>
          {eventImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              style={{
                width: index === currentImageIndex ? '40px' : '12px',
                height: '4px',
                borderRadius: '2px',
                border: 'none',
                background: index === currentImageIndex 
                  ? 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)' 
                  : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.4s ease'
              }}
            />
          ))}
        </div>

        {/* Current Image Info */}
        <div style={{
          position: 'absolute',
          bottom: '6rem',
          right: '2rem',
          background: 'rgba(0,0,0,0.6)',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          zIndex: '3'
        }}>
          <h3 style={{
            fontSize: '1.2rem',
            fontWeight: '600',
            color: 'white',
            margin: '0 0 0.5rem 0'
          }}>{eventImages[currentImageIndex].title}</h3>
          <p style={{
            fontSize: '0.9rem',
            color: 'rgba(255,255,255,0.8)',
            margin: '0'
          }}>{eventImages[currentImageIndex].description}</p>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #0a0a1e 0%, #1a1a2e 100%)',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {/* Section Header */}
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <div style={{
              marginBottom: '1rem'
            }}>
              <span style={{
                display: 'inline-block',
                padding: '0.5rem 1.5rem',
                background: 'rgba(74, 144, 226, 0.1)',
                color: '#4A90E2',
                borderRadius: '50px',
                fontSize: '0.8rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                border: '1px solid rgba(74, 144, 226, 0.3)'
              }}>About Eventify</span>
            </div>
            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              color: 'white',
              marginBottom: '1.5rem',
              animation: 'slideUp 1s ease-out'
            }}>Transforming Events Into Memories</h2>
            <p style={{
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.8)',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.7'
            }}>
              We're more than just an event platform. We're your partners in creating unforgettable experiences 
              that bring people together and celebrate life's most precious moments.
            </p>
          </div>

          {/* About Content Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '4rem',
            marginBottom: '5rem'
          }}>
            {/* Our Story */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '20px',
              padding: '3rem',
              border: '1px solid rgba(74, 144, 226, 0.2)',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.4s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.borderColor = 'rgba(74, 144, 226, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(74, 144, 226, 0.2)';
            }}
            >
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '2rem'
              }}>
                <span style={{ fontSize: '2rem' }}>🎯</span>
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '1rem'
              }}>Our Mission</h3>
              <p style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: '1rem',
                lineHeight: '1.8'
              }}>
                To revolutionize the event management industry by seamlessly connecting event planners 
                with premium venues, ensuring every celebration is executed flawlessly. We believe every 
                event deserves professional attention and every moment should be memorable.
              </p>
            </div>

            {/* Our Vision */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '20px',
              padding: '3rem',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.4s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.2)';
            }}
            >
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #A855F7 0%, #EC4899 100%)',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '2rem'
              }}>
                <span style={{ fontSize: '2rem' }}>✨</span>
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '1rem'
              }}>Our Vision</h3>
              <p style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: '1rem',
                lineHeight: '1.8'
              }}>
                To become the world's most trusted event management ecosystem where creativity meets 
                technology. We envision a future where planning any event is effortless, enjoyable, 
                and results in extraordinary experiences that exceed expectations.
              </p>
            </div>
          </div>

          {/* Company Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            textAlign: 'center'
          }}>
            {[
              { number: '500+', label: 'Premium Venues', icon: '🏢' },
              { number: '1000+', label: 'Events Planned', icon: '🎉' },
              { number: '50+', label: 'Cities Covered', icon: '🌍' },
              { number: '24/7', label: 'Customer Support', icon: '💬' }
            ].map((stat, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '15px',
                  padding: '2.5rem 1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-5px)';
                  e.target.style.borderColor = 'rgba(74, 144, 226, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{stat.icon}</div>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: '800',
                  color: '#4A90E2',
                  marginBottom: '0.5rem'
                }}>{stat.number}</div>
                <div style={{
                  fontSize: '1rem',
                  color: 'rgba(255,255,255,0.8)',
                  fontWeight: '500'
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced 3D Animated Services Section */}
      <section id="services" style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
        position: 'relative',
        overflow: 'hidden',
        perspective: '1000px'
      }}>
        {/* Enhanced 3D Background Effects */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(74, 144, 226, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'float3D 8s ease-in-out infinite',
          transform: 'translateZ(50px)'
        }} />
        <div style={{
          position: 'absolute',
          top: '30%',
          right: '10%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'float3D 6s ease-in-out infinite reverse',
          transform: 'translateZ(30px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          left: '15%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(100px)',
          animation: 'rotate3D 12s linear infinite',
          transform: 'translateZ(20px)'
        }} />

        {/* Floating 3D Particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              background: 'rgba(74, 144, 226, 0.6)',
              borderRadius: '50%',
              top: `${20 + (i * 10)}%`,
              left: `${10 + (i * 8)}%`,
              animation: `particle3D ${4 + (i * 0.5)}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
              transform: `translateZ(${10 + (i * 5)}px)`
            }}
          />
        ))}

        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          position: 'relative',
          zIndex: '10'
        }}>
          {/* Section Header with 3D Effect */}
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem',
            transform: 'translateZ(30px)'
          }}>
            <div style={{
              marginBottom: '1rem'
            }}>
              <span style={{
                display: 'inline-block',
                padding: '0.5rem 1.5rem',
                background: 'rgba(168, 85, 247, 0.15)',
                color: '#A855F7',
                borderRadius: '50px',
                fontSize: '0.8rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                animation: 'pulse3D 3s ease-in-out infinite',
                boxShadow: '0 8px 32px rgba(168, 85, 247, 0.2)'
              }}>Our Services</span>
            </div>
            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              color: 'white',
              marginBottom: '1.5rem',
              animation: 'slideUp3D 1s ease-out',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
            }}>Premium Event Solutions</h2>
            <p style={{
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.8)',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: '1.7',
              animation: 'slideUp3D 1s ease-out 0.2s both'
            }}>
              Experience the future of event management with our cutting-edge solutions and immersive experiences.
            </p>
          </div>

          {/* Enhanced 3D Services Grid (Removed Private House Parties) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '3rem',
            perspective: '1000px'
          }}>
            {[
              {
                icon: '🎵',
                title: 'Live Concerts & Shows',
                description: 'Immersive concert experiences with 360° sound design, holographic displays, and interactive stage environments that transport audiences into the music.',
                features: ['3D Sound Engineering', 'Holographic Displays', 'Interactive Stages', 'VR Integration'],
                gradient: 'linear-gradient(135deg, #4A90E2 0%, #3B82F6 100%)',
                glowColor: '#4A90E2',
                delay: '0.1s'
              },
              {
                icon: '🍸',
                title: 'Nightclub & Party Events',
                description: 'Next-generation nightlife with AI-powered lighting, immersive soundscapes, and smart venue integration for the ultimate party experience.',
                features: ['AI Lighting Systems', 'Smart Bar Tech', '3D Projection Mapping', 'Biometric VIP Access'],
                gradient: 'linear-gradient(135deg, #A855F7 0%, #8B5CF6 100%)',
                glowColor: '#A855F7',
                delay: '0.2s'
              },
              {
                icon: '💒',
                title: 'Wedding Celebrations',
                description: 'Fairytale weddings powered by augmented reality decor, drone photography, and personalized digital experiences for your perfect day.',
                features: ['AR Decor Systems', 'Drone Cinematography', 'Digital Guest Books', 'Smart Lighting'],
                gradient: 'linear-gradient(135deg, #EC4899 0%, #F43F5E 100%)',
                glowColor: '#EC4899',
                delay: '0.3s'
              },
              {
                icon: '🏡',
                title: 'Farmhouse & Outdoor Events',
                description: 'Revolutionary outdoor celebrations with weather-adaptive technology, eco-smart installations, and augmented natural environments.',
                features: ['Weather Tech', 'Eco-Smart Setup', 'AR Nature Effects', 'Solar Power Systems'],
                gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                glowColor: '#10B981',
                delay: '0.4s'
              },
              {
                icon: '🏛️',
                title: 'Corporate & Banquet Events',
                description: 'Future-forward corporate events featuring holographic presentations, AI-powered networking, and immersive business environments.',
                features: ['Holographic Meetings', 'AI Networking', 'Smart Presentation', 'Digital Twins'],
                gradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
                glowColor: '#EF4444',
                delay: '0.5s'
              }
            ].map((service, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '25px',
                  padding: '3.5rem',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  animation: `slideUp3D 0.8s ease-out ${service.delay} both`,
                  transformStyle: 'preserve-3d',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-15px) translateZ(20px) rotateX(5deg)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                  e.currentTarget.style.boxShadow = `0 30px 80px rgba(0, 0, 0, 0.3), 0 0 50px ${service.glowColor}40`;
                  e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) translateZ(0) rotateX(0deg)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                }}
              >
                {/* Animated Background Gradient */}
                <div style={{
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  right: '0',
                  height: '5px',
                  background: service.gradient,
                  animation: 'shimmer 3s ease-in-out infinite'
                }} />

                {/* 3D Floating Icon */}
                <div style={{
                  width: '90px',
                  height: '90px',
                  background: service.gradient,
                  borderRadius: '25px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.8rem',
                  marginBottom: '2.5rem',
                  boxShadow: `0 15px 40px rgba(0, 0, 0, 0.3), 0 0 30px ${service.glowColor}30`,
                  animation: 'iconFloat3D 4s ease-in-out infinite',
                  transform: 'translateZ(10px)',
                  position: 'relative'
                }}>
                  {service.icon}
                  {/* Icon Glow Effect */}
                  <div style={{
                    position: 'absolute',
                    inset: '-10px',
                    background: service.gradient,
                    borderRadius: '30px',
                    filter: 'blur(20px)',
                    opacity: '0.3',
                    zIndex: '-1',
                    animation: 'iconGlow 3s ease-in-out infinite alternate'
                  }} />
                </div>
                
                <h3 style={{
                  fontSize: '1.6rem',
                  fontWeight: '800',
                  color: 'white',
                  marginBottom: '1.5rem',
                  transform: 'translateZ(5px)',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
                }}>{service.title}</h3>
                
                <p style={{
                  color: 'rgba(255,255,255,0.85)',
                  fontSize: '1.05rem',
                  lineHeight: '1.7',
                  marginBottom: '2.5rem',
                  transform: 'translateZ(3px)'
                }}>{service.description}</p>
                
                {/* Enhanced Features List with 3D Effect */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '1rem'
                }}>
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.8rem',
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        transform: 'translateZ(2px)',
                        animation: `featureFloat ${2 + (idx * 0.3)}s ease-in-out infinite`,
                        animationDelay: `${idx * 0.2}s`
                      }}
                    >
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: service.gradient,
                        boxShadow: `0 0 15px ${service.glowColor}60`,
                        animation: 'dotPulse 2s ease-in-out infinite'
                      }} />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* 3D Hover Effect Overlay */}
                <div style={{
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  right: '0',
                  bottom: '0',
                  background: `linear-gradient(135deg, ${service.glowColor}10 0%, transparent 100%)`,
                  borderRadius: '25px',
                  opacity: '0',
                  transition: 'opacity 0.6s ease',
                  pointerEvents: 'none'
                }} />
              </div>
            ))}
          </div>

          {/* Enhanced Call to Action with 3D Effect */}
          <div style={{
            textAlign: 'center',
            marginTop: '6rem',
            transform: 'translateZ(20px)'
          }}>
            <button
              onClick={() => scrollToSection('contact')}
              style={{
                background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                color: 'white',
                border: 'none',
                padding: '2rem 4rem',
                borderRadius: '15px',
                fontSize: '1.3rem',
                fontWeight: '800',
                cursor: 'pointer',
                transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 15px 50px rgba(74, 144, 226, 0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-5px) translateZ(10px) scale(1.05)';
                e.target.style.boxShadow = '0 25px 80px rgba(74, 144, 226, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) translateZ(0) scale(1)';
                e.target.style.boxShadow = '0 15px 50px rgba(74, 144, 226, 0.4)';
              }}
            >
              <span style={{ position: 'relative', zIndex: '1' }}>Experience the Future</span>
              {/* Button Glow Effect */}
              <div style={{
                position: 'absolute',
                top: '-2px',
                left: '-2px',
                right: '-2px',
                bottom: '-2px',
                background: 'linear-gradient(45deg, #4A90E2, #A855F7, #4A90E2)',
                borderRadius: '17px',
                zIndex: '-1',
                animation: 'buttonGlow 3s ease-in-out infinite',
                filter: 'blur(10px)'
              }} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" style={{
        background: 'linear-gradient(180deg, #16213e 0%, #000000 100%)',
        padding: '6rem 2rem 3rem 2rem',
        borderTop: '1px solid rgba(74, 144, 226, 0.2)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '4rem',
            marginBottom: '4rem'
          }}>
            {/* Company Info */}
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '2rem'
              }}>
                <div style={{
                  width: '45px',
                  height: '45px',
                  background: 'linear-gradient(135deg, #4A90E2 0%, #A855F7 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ 
                    color: 'white', 
                    fontSize: '1.6rem', 
                    fontWeight: '700'
                  }}>E</span>
                </div>
                <div>
                  <h3 style={{
                    fontSize: '1.8rem',
                    fontWeight: '700',
                    margin: '0',
                    color: 'white'
                  }}>Eventify</h3>
                  <p style={{
                    fontSize: '0.7rem',
                    color: '#4A90E2',
                    margin: '0',
                    fontWeight: '500',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em'
                  }}>Media Server for all Events</p>
                </div>
              </div>
              <p style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: '1rem',
                lineHeight: '1.7'
              }}>
                Creating extraordinary events and unforgettable experiences through our premium network 
                of venues and professional event planners.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                marginBottom: '2rem',
                color: 'white'
              }}>Our Services</h4>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}>
                {[
                  'Live Concert Production',
                  'Nightclub Events',
                  'Wedding Planning',
                  'Farmhouse Parties',
                  'Corporate Events',
                  'Banquet Hall Management'
                ].map((service) => (
                  <a
                    key={service}
                    href="#"
                    style={{
                      color: 'rgba(255,255,255,0.7)',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#4A90E2'}
                    onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
                  >
                    {service}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                marginBottom: '2rem',
                color: 'white'
              }}>Get In Touch</h4>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}>
                {[
                  { icon: '📧', text: 'contact@eventify.com' },
                  { icon: '📞', text: '+91 98765 43210' },
                  { icon: '📍', text: 'Mumbai, Maharashtra, India' },
                  { icon: '🕐', text: '24/7 Customer Support' }
                ].map((contact, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '35px',
                      height: '35px',
                      background: 'rgba(74, 144, 226, 0.2)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {contact.icon}
                    </div>
                    <span style={{
                      color: 'rgba(255,255,255,0.8)',
                      fontSize: '0.95rem'
                    }}>{contact.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div style={{
            borderTop: '1px solid rgba(74, 144, 226, 0.2)',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}>
            <p style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.9rem',
              margin: '0'
            }}>
              © 2025 Eventify. All rights reserved. | Connecting venues with extraordinary events
            </p>
          </div>
        </div>
      </footer>

      {/* Enhanced CSS 3D Animations */}
      <style jsx>{`
        @keyframes float3D {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) translateZ(0px) rotateX(0deg) rotateY(0deg); 
          }
          25% { 
            transform: translateY(-20px) translateX(10px) translateZ(10px) rotateX(5deg) rotateY(5deg); 
          }
          50% { 
            transform: translateY(-10px) translateX(-5px) translateZ(20px) rotateX(-3deg) rotateY(10deg); 
          }
          75% { 
            transform: translateY(-25px) translateX(8px) translateZ(15px) rotateX(7deg) rotateY(-5deg); 
          }
        }
        
        @keyframes rotate3D {
          0% { 
            transform: translateZ(20px) rotateX(0deg) rotateY(0deg) rotateZ(0deg); 
          }
          33% { 
            transform: translateZ(30px) rotateX(120deg) rotateY(120deg) rotateZ(120deg); 
          }
          66% { 
            transform: translateZ(10px) rotateX(240deg) rotateY(240deg) rotateZ(240deg); 
          }
          100% { 
            transform: translateZ(20px) rotateX(360deg) rotateY(360deg) rotateZ(360deg); 
          }
        }
        
        @keyframes particle3D {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) translateZ(0px) scale(1);
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-30px) translateX(20px) translateZ(10px) scale(1.2);
            opacity: 1;
          }
        }
        
        @keyframes slideUp3D {
          from { 
            opacity: 0; 
            transform: translateY(60px) translateZ(-20px) rotateX(-10deg); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) translateZ(0) rotateX(0deg); 
          }
        }
        
        @keyframes pulse3D {
          0%, 100% { 
            transform: scale(1) translateZ(0px);
            box-shadow: 0 8px 32px rgba(168, 85, 247, 0.2);
          }
          50% { 
            transform: scale(1.05) translateZ(5px);
            box-shadow: 0 12px 40px rgba(168, 85, 247, 0.4);
          }
        }
        
        @keyframes iconFloat3D {
          0%, 100% { 
            transform: translateZ(10px) translateY(0px) rotateY(0deg); 
          }
          50% { 
            transform: translateZ(15px) translateY(-8px) rotateY(180deg); 
          }
        }
        
        @keyframes iconGlow {
          0% { opacity: 0.2; }
          100% { opacity: 0.5; }
        }
        
        @keyframes featureFloat {
          0%, 100% { 
            transform: translateZ(2px) translateY(0px); 
          }
          50% { 
            transform: translateZ(5px) translateY(-3px); 
          }
        }
        
        @keyframes dotPulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 0.8;
          }
          50% { 
            transform: scale(1.3);
            opacity: 1;
          }
        }
        
        @keyframes shimmer {
          0% { 
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transform: translateX(-100%);
          }
          100% { 
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transform: translateX(100%);
          }
        }
        
        @keyframes buttonGlow {
          0%, 100% { 
            opacity: 0.5;
            transform: scale(1);
          }
          50% { 
            opacity: 0.8;
            transform: scale(1.02);
          }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
