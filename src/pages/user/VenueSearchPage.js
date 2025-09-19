import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Users, Star } from 'lucide-react';

const VenueSearchPage = () => {
  const [venues, setVenues] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock venues data
    const mockVenues = [
      {
        id: 1,
        name: "Grand Ballroom Palace",
        location: "Mumbai, Maharashtra",
        price: 50000,
        capacity: 500,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=300&fit=crop"
      },
      {
        id: 2,
        name: "Sunset Garden Resort",
        location: "Goa",
        price: 30000,
        capacity: 200,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&h=300&fit=crop"
      },
      {
        id: 3,
        name: "Corporate Hub Convention Center",
        location: "Delhi, India",
        price: 75000,
        capacity: 1000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop"
      }
    ];

    // Simulate loading
    setTimeout(() => {
      setVenues(mockVenues);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredVenues = venues.filter(venue =>
    venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    venue.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ 
      background: '#f8fafc', 
      minHeight: '100vh',
      padding: '2rem 1rem' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold',
            color: '#1e293b',
            marginBottom: '1rem',
            lineHeight: '1.2'
          }}>
            Find Your Perfect Venue
          </h1>
          <p style={{ 
            color: '#64748b', 
            fontSize: '1.2rem',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Discover amazing venues for your special events
          </p>
        </div>

        {/* Search Bar */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '1rem',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
          marginBottom: '3rem'
        }}>
          <div style={{ position: 'relative' }}>
            <Search 
              size={24} 
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af'
              }}
            />
            <input
              type="text"
              placeholder="Search venues by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem 1rem 1rem 3.5rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.75rem',
                fontSize: '1.1rem',
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.3s'
              }}
            />
          </div>
        </div>

        {/* Results Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ 
            fontSize: '2rem', 
            color: '#1e293b', 
            margin: 0,
            fontWeight: '600'
          }}>
            {loading ? 'Loading venues...' : `${filteredVenues.length} venues found`}
          </h2>
        </div>

        {/* Loading State */}
        {loading ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '300px',
            fontSize: '1.2rem',
            color: '#64748b'
          }}>
            <div style={{
              background: 'white',
              padding: '2rem 3rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
            }}>
              Loading amazing venues...
            </div>
          </div>
        ) : (
          /* Venues Grid */
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '2rem'
          }}>
            {filteredVenues.map(venue => (
              <div 
                key={venue.id}
                style={{
                  background: 'white',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'pointer'
                }}
              >
                {/* Image */}
                <div style={{ 
                  height: '240px', 
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <img
                    src={venue.image}
                    alt={venue.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  {/* Rating Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: 'white',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}>
                    <Star size={16} fill="currentColor" />
                    {venue.rating}
                  </div>
                </div>
                
                {/* Content */}
                <div style={{ padding: '1.5rem' }}>
                  {/* Title */}
                  <h3 style={{
                    fontSize: '1.3rem',
                    fontWeight: 'bold',
                    color: '#1e293b',
                    margin: '0 0 0.75rem 0',
                    lineHeight: '1.3'
                  }}>
                    {venue.name}
                  </h3>
                  
                  {/* Location */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#64748b',
                    fontSize: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <MapPin size={18} />
                    <span>{venue.location}</span>
                  </div>

                  {/* Capacity */}
                  <div style={{ 
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#0369a1',
                    fontSize: '0.95rem'
                  }}>
                    <Users size={16} />
                    <span>Up to {venue.capacity.toLocaleString()} guests</span>
                  </div>

                  {/* Price and Button */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <div style={{ 
                        color: '#64748b', 
                        fontSize: '0.9rem',
                        marginBottom: '0.25rem'
                      }}>
                        Starting from
                      </div>
                      <div style={{
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        color: '#1e293b'
                      }}>
                        ₹{venue.price.toLocaleString()}
                      </div>
                    </div>
                    
                    {/* VIEW DETAILS BUTTON - THIS WILL WORK */}
                    <Link 
                      to={`/venue/${venue.id}`}
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '0.75rem',
                        textDecoration: 'none',
                        fontWeight: '600',
                        fontSize: '0.95rem',
                        display: 'inline-block',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                      }}
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredVenues.length === 0 && !loading && (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'white',
            borderRadius: '1rem',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ 
              fontSize: '1.5rem', 
              marginBottom: '1rem', 
              color: '#64748b' 
            }}>
              No venues found
            </h3>
            <p style={{ 
              color: '#94a3b8', 
              fontSize: '1rem' 
            }}>
              Try adjusting your search terms
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VenueSearchPage;
