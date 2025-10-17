// src/pages/LandingPage.js (Complete Version with About Us, Services & Footer)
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
      url: 'https://www.thetimes.com/imageserver/image/%2Fmethode%2Ftimes%2Fprod%2Fweb%2Fbin%2F322a3f92-1a85-4df7-aafb-7ec927249948.jpg?crop=4999%2C2812%2C0%2C260&resize=1500',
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
      <style jsx>{`
        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -30px); }
        }
        
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scaleInUp {
          from { opacity: 0; transform: translateY(30px) scale(0.8); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 20px rgba(74, 144, 226, 0.3); }
          50% { box-shadow: 0 0 40px rgba(74, 144, 226, 0.6); }
        }
        
        @keyframes iconBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes iconRotate {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(10deg) scale(1.1); }
        }
        
        @keyframes particleFloat {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.4; }
          25% { transform: translate(30px, -30px) scale(1.2); opacity: 0.7; }
          50% { transform: translate(-20px, -50px) scale(0.9); opacity: 1; }
          75% { transform: translate(25px, -35px) scale(1.1); opacity: 0.6; }
        }
        
        @keyframes shimmerEffect {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
        
        @keyframes iconFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        
        @keyframes featureSlide {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(3px); }
        }
        
        @keyframes dotBlink {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
      `}</style>

      {/* Navigation Header */}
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

          {/* Navigation - UPDATED */}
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
            
            {/* UPDATED: Single Login/Signup Button */}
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
              Login / Signup
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section - UNCHANGED CAROUSEL */}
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

      {/* About Us Section - Single Paragraph */}
      <section id="about" style={{
        padding: '10rem 2rem',
        background: 'linear-gradient(180deg, #0a0a1e 0%, #1a1a2e 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Background Elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(74, 144, 226, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'floatSlow 10s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '15%',
          left: '10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'floatSlow 8s ease-in-out infinite reverse'
        }} />

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: '5',
          textAlign: 'center'
        }}>
          {/* Section Header */}
          <div style={{
            marginBottom: '3rem',
            animation: 'fadeInDown 1s ease-out'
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
              border: '1px solid rgba(74, 144, 226, 0.3)',
              animation: 'glowPulse 3s ease-in-out infinite',
              marginBottom: '2rem'
            }}>About Eventify</span>

            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              color: 'white',
              marginBottom: '3rem',
              animation: 'slideUpFade 1s ease-out 0.2s both',
              background: 'linear-gradient(135deg, #fff 0%, #4A90E2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Transforming Events Into Memories</h2>
          </div>

          {/* Single About Paragraph */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '25px',
            padding: '4rem',
            border: '1px solid rgba(74, 144, 226, 0.2)',
            backdropFilter: 'blur(10px)',
            maxWidth: '1000px',
            margin: '0 auto 4rem auto',
            animation: 'scaleInUp 1s ease-out 0.4s both'
          }}>
            <p style={{
              fontSize: '1.3rem',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: '2',
              margin: '0',
              textAlign: 'justify'
            }}>
              <strong>Eventify</strong> is India's premier event management platform that revolutionizes how celebrations come to life. 
              We connect event planners, venue owners, and managers through cutting-edge technology to create unforgettable experiences. 
              From intimate house parties and farmhouse gatherings to grand weddings, corporate events, and nightclub celebrations, 
              we provide end-to-end solutions for every occasion. Our platform features over <strong>500+ premium venues</strong> across 
              <strong>50+ cities</strong>, offering everything from banquet halls and outdoor spaces to unique event locations. 
              With professional event management tools, real-time booking systems, and dedicated customer support, 
              we ensure every celebration is executed flawlessly. Whether you're planning a birthday party, wedding ceremony, 
              corporate conference, or music concert, Eventify transforms your vision into reality with precision, creativity, 
              and unmatched service excellence.
            </p>
          </div>

          {/* Animated Stats Counter */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            textAlign: 'center'
          }}>
            {[
              { number: '500+', label: 'Premium Venues', icon: '🏢', color: '#4A90E2', delay: '0.6s' },
              { number: '1000+', label: 'Events Planned', icon: '🎉', color: '#A855F7', delay: '0.8s' },
              { number: '50+', label: 'Cities Covered', icon: '🌍', color: '#10B981', delay: '1s' },
              { number: '24/7', label: 'Customer Support', icon: '💬', color: '#EF4444', delay: '1.2s' }
            ].map((stat, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '20px',
                  padding: '3rem 1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  animation: `scaleInUp 0.8s ease-out ${stat.delay} both`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px) scale(1.05)';
                  e.currentTarget.style.borderColor = `${stat.color}60`;
                  e.currentTarget.style.boxShadow = `0 15px 40px ${stat.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ 
                  fontSize: '3.5rem', 
                  marginBottom: '1rem',
                  animation: 'iconRotate 3s ease-in-out infinite'
                }}>{stat.icon}</div>
                <div style={{
                  fontSize: '2.8rem',
                  fontWeight: '800',
                  color: stat.color,
                  marginBottom: '0.75rem',
                  textShadow: `0 0 20px ${stat.color}60`
                }}>{stat.number}</div>
                <div style={{
                  fontSize: '1.05rem',
                  color: 'rgba(255,255,255,0.9)',
                  fontWeight: '600',
                  letterSpacing: '0.05em'
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Content */}
      <section id="services" style={{
        padding: '10rem 2rem',
        background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* 3D Animated Background */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: `${3 + (i % 3)}px`,
              height: `${3 + (i % 3)}px`,
              background: `rgba(${74 + (i * 10) % 100}, ${144 + (i * 5) % 50}, ${226}, 0.6)`,
              borderRadius: '50%',
              top: `${(i * 7) % 100}%`,
              left: `${(i * 11) % 100}%`,
              animation: `particleFloat ${3 + (i % 5)}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
              filter: 'blur(1px)'
            }}
          />
        ))}

        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          position: 'relative',
          zIndex: '10'
        }}>
          {/* Section Header */}
          <div style={{
            textAlign: 'center',
            marginBottom: '5rem',
            animation: 'fadeInDown 1s ease-out'
          }}>
            <span style={{
              display: 'inline-block',
              padding: '0.6rem 1.8rem',
              background: 'rgba(168, 85, 247, 0.15)',
              color: '#A855F7',
              borderRadius: '50px',
              fontSize: '0.85rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              marginBottom: '1.5rem',
              animation: 'glowPulse 3s ease-in-out infinite',
              boxShadow: '0 8px 32px rgba(168, 85, 247, 0.3)'
            }}>Our Premium Services</span>

            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              color: 'white',
              marginBottom: '1.5rem',
              animation: 'slideUpFade 1s ease-out 0.2s both',
              background: 'linear-gradient(135deg, #fff 0%, #A855F7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Extraordinary Event Solutions</h2>

            <p style={{
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.8)',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.8',
              animation: 'slideUpFade 1s ease-out 0.4s both'
            }}>
              Experience cutting-edge event management with our innovative solutions designed for unforgettable celebrations
            </p>
          </div>

          {/* Services Grid with Enhanced 3D Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '3rem'
          }}>
            {[
              {
                icon: '🎵',
                title: 'Live Concerts & Shows',
                description: 'Immersive concert experiences with 360° sound design, dynamic lighting systems, and professional stage management that transport audiences into the heart of the music.',
                features: ['360° Sound Engineering', 'Dynamic Stage Lighting', 'Professional Equipment', 'Live Streaming Setup'],
                gradient: 'linear-gradient(135deg, #4A90E2 0%, #3B82F6 100%)',
                glowColor: '#4A90E2',
                delay: '0.2s'
              },
              {
                icon: '🍸',
                title: 'Nightclub & Party Events',
                description: 'Next-generation nightlife experiences with state-of-the-art lighting, immersive soundscapes, and premium venue setups for the ultimate party atmosphere.',
                features: ['Premium Sound Systems', 'LED Lighting Design', 'VIP Lounge Setup', 'Professional DJ Booth'],
                gradient: 'linear-gradient(135deg, #A855F7 0%, #8B5CF6 100%)',
                glowColor: '#A855F7',
                delay: '0.4s'
              },
              {
                icon: '💒',
                title: 'Wedding Celebrations',
                description: 'Fairytale weddings with elegant decor, professional photography, personalized themes, and meticulous planning to make your special day absolutely perfect.',
                features: ['Custom Decor Design', 'Professional Photography', 'Catering Services', 'Wedding Coordination'],
                gradient: 'linear-gradient(135deg, #EC4899 0%, #F43F5E 100%)',
                glowColor: '#EC4899',
                delay: '0.6s'
              },
              {
                icon: '🏡',
                title: 'Farmhouse & Outdoor Events',
                description: 'Spectacular outdoor celebrations with natural ambiance, weather-adaptive setups, eco-friendly installations, and breathtaking open-air experiences.',
                features: ['Outdoor Setup Design', 'Weather Protection', 'Natural Lighting', 'Garden Arrangements'],
                gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                glowColor: '#10B981',
                delay: '0.8s'
              },
              {
                icon: '🏛️',
                title: 'Corporate & Banquet Events',
                description: 'Professional corporate events with cutting-edge presentation tech, networking spaces, elegant banquet setups, and seamless business environments.',
                features: ['Conference Setup', 'Presentation Tech', 'Networking Spaces', 'Catering & Service'],
                gradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
                glowColor: '#EF4444',
                delay: '1s'
              },
              {
                icon: '🎪',
                title: 'Special Occasions',
                description: 'Memorable celebrations for birthdays, anniversaries, and milestone events with creative themes, entertainment, and personalized touches.',
                features: ['Theme Decoration', 'Entertainment Setup', 'Photo Booth', 'Custom Cakes & Treats'],
                gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                glowColor: '#F59E0B',
                delay: '1.2s'
              }
            ].map((service, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '25px',
                  padding: '3.5rem',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  animation: `scaleInUp 0.8s ease-out ${service.delay} both`,
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-15px) scale(1.02)';
                  e.currentTarget.style.borderColor = `${service.glowColor}60`;
                  e.currentTarget.style.boxShadow = `0 25px 60px ${service.glowColor}40`;
                  e.currentTarget.style.background = 'rgba(255,255,255,0.10)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                }}
              >
                {/* Top Gradient Bar */}
                <div style={{
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  right: '0',
                  height: '4px',
                  background: service.gradient,
                  animation: 'shimmerEffect 2s ease-in-out infinite'
                }} />

                {/* Animated Icon */}
                <div style={{
                  width: '85px',
                  height: '85px',
                  background: service.gradient,
                  borderRadius: '22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  marginBottom: '2.5rem',
                  boxShadow: `0 12px 35px ${service.glowColor}50`,
                  animation: 'iconFloat 4s ease-in-out infinite',
                  position: 'relative'
                }}>
                  {service.icon}
                </div>
                
                <h3 style={{
                  fontSize: '1.6rem',
                  fontWeight: '800',
                  color: 'white',
                  marginBottom: '1.5rem',
                  letterSpacing: '-0.02em'
                }}>{service.title}</h3>
                
                <p style={{
                  color: 'rgba(255,255,255,0.85)',
                  fontSize: '1.05rem',
                  lineHeight: '1.7',
                  marginBottom: '2.5rem'
                }}>{service.description}</p>
                
                {/* Features Grid */}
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
                        gap: '0.75rem',
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        animation: `featureSlide ${1.5 + (idx * 0.2)}s ease-out infinite`,
                        animationDelay: `${idx * 0.1}s`
                      }}
                    >
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: service.gradient,
                        boxShadow: `0 0 12px ${service.glowColor}80`,
                        animation: 'dotBlink 2s ease-in-out infinite'
                      }} />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer id="contact" style={{
        background: 'linear-gradient(180deg, #16213e 0%, #000000 100%)',
        padding: '6rem 2rem 3rem 2rem',
        borderTop: '1px solid rgba(74, 144, 226, 0.2)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {/* Footer Content Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem',
            marginBottom: '3rem'
          }}>
            {/* Company Info */}
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.5rem'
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
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: 'white',
                    margin: '0'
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
                color: 'rgba(255,255,255,0.7)',
                fontSize: '1rem',
                lineHeight: '1.6',
                marginBottom: '2rem'
              }}>
                India's premier event management platform connecting venues, planners, and celebration dreams.
                Creating unforgettable memories, one event at a time.
              </p>
              
              {/* Social Links */}
              <div style={{
                display: 'flex',
                gap: '1rem'
              }}>
                {['📘', '📸', '🐦', '💼'].map((icon, index) => (
                  <div
                    key={index}
                    style={{
                      width: '45px',
                      height: '45px',
                      background: 'rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontSize: '1.5rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(74, 144, 226, 0.3)';
                      e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '1.5rem'
              }}>Quick Links</h3>
              <ul style={{
                listStyle: 'none',
                padding: '0',
                margin: '0'
              }}>
                {[
                  { name: 'About Us', action: () => scrollToSection('about') },
                  { name: 'Services', action: () => scrollToSection('services') },
                  { name: 'Contact Us', action: () => scrollToSection('contact') },
                  { name: 'Login / Register', action: () => navigate('/auth') }
                ].map((link, index) => (
                  <li key={index} style={{ marginBottom: '1rem' }}>
                    <button
                      onClick={link.action}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'rgba(255,255,255,0.7)',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        textAlign: 'left',
                        padding: '0'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.color = '#4A90E2';
                        e.target.style.transform = 'translateX(5px)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = 'rgba(255,255,255,0.7)';
                        e.target.style.transform = 'translateX(0)';
                      }}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '1.5rem'
              }}>Contact Info</h3>
              <div style={{ space: '1.5rem' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(74, 144, 226, 0.2)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '1.2rem' }}>📧</span>
                  </div>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0', fontSize: '0.9rem' }}>Email</p>
                    <p style={{ color: 'white', margin: '0', fontWeight: '600' }}>info@eventify.com</p>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(168, 85, 247, 0.2)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '1.2rem' }}>📞</span>
                  </div>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0', fontSize: '0.9rem' }}>Phone</p>
                    <p style={{ color: 'white', margin: '0', fontWeight: '600' }}>+91 98765 43210</p>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(16, 185, 129, 0.2)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '1.2rem' }}>📍</span>
                  </div>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0', fontSize: '0.9rem' }}>Address</p>
                    <p style={{ color: 'white', margin: '0', fontWeight: '600' }}>Mumbai, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <p style={{
              color: 'rgba(255,255,255,0.6)',
              margin: '0',
              fontSize: '0.9rem'
            }}>
              © 2024 Eventify. All rights reserved. Made with ❤️ in India
            </p>
            <p style={{
              color: 'rgba(255,255,255,0.6)',
              margin: '0',
              fontSize: '0.9rem'
            }}>
              Privacy Policy • Terms of Service • Support
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
