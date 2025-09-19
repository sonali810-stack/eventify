import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  DollarSign,
  Eye,
  Star,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  LogOut,
  User,
  CreditCard,
  Bell
} from 'lucide-react';

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Mock user bookings data
    const mockBookings = [
      {
        id: 1,
        bookingId: 'BK001',
        venueName: 'Grand Ballroom Palace',
        venueLocation: 'Mumbai, Maharashtra',
        venueImage: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=300&h=200&fit=crop',
        eventDate: '2025-10-15',
        eventType: 'Wedding',
        guests: 300,
        amount: 50000,
        advancePaid: 15000,
        status: 'confirmed',
        bookingDate: '2025-09-10'
      },
      {
        id: 2,
        bookingId: 'BK002',
        venueName: 'Sunset Garden Resort',
        venueLocation: 'Goa',
        venueImage: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=300&h=200&fit=crop',
        eventDate: '2025-11-20',
        eventType: 'Anniversary',
        guests: 50,
        amount: 25000,
        advancePaid: 0,
        status: 'pending',
        bookingDate: '2025-09-18'
      },
      {
        id: 3,
        bookingId: 'BK003',
        venueName: 'Corporate Hub Center',
        venueLocation: 'Delhi, India',
        venueImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=300&h=200&fit=crop',
        eventDate: '2025-09-20',
        eventType: 'Birthday Party',
        guests: 80,
        amount: 35000,
        advancePaid: 35000,
        status: 'completed',
        bookingDate: '2025-08-15'
      }
    ];

    // Mock favorite venues
    const mockFavorites = [
      {
        id: 1,
        name: 'Ocean View Resort',
        location: 'Goa',
        price: 40000,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=200&fit=crop'
      },
      {
        id: 2,
        name: 'Mountain Valley Lodge',
        location: 'Shimla, HP',
        price: 60000,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=300&h=200&fit=crop'
      }
    ];

    setTimeout(() => {
      setBookings(mockBookings);
      setFavorites(mockFavorites);
      setLoading(false);
    }, 1000);
  }, [user, navigate]);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'confirmed':
        return { bg: '#dcfce7', color: '#16a34a', icon: CheckCircle, text: 'Confirmed' };
      case 'pending':
        return { bg: '#fef3c7', color: '#d97706', icon: AlertCircle, text: 'Pending' };
      case 'cancelled':
        return { bg: '#fee2e2', color: '#dc2626', icon: XCircle, text: 'Cancelled' };
      case 'completed':
        return { bg: '#e0e7ff', color: '#4f46e5', icon: CheckCircle, text: 'Completed' };
      default:
        return { bg: '#f3f4f6', color: '#6b7280', icon: AlertCircle, text: 'Unknown' };
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div>Loading dashboard...</div>
      </div>
    );
  }

  const upcomingBookings = bookings.filter(booking => 
    new Date(booking.eventDate) > new Date() && booking.status !== 'cancelled'
  );

  const totalSpent = bookings
    .filter(booking => booking.status !== 'cancelled')
    .reduce((sum, booking) => sum + booking.advancePaid, 0);

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div>
              <h1 style={{ fontSize: '2rem', margin: 0, marginBottom: '0.5rem' }}>
                Welcome back, {user.name}!
              </h1>
              <p style={{ opacity: 0.9, margin: 0 }}>
                Manage your bookings and discover new venues
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button style={{
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '0.5rem',
                padding: '0.5rem',
                cursor: 'pointer'
              }}>
                <Bell size={18} />
              </button>
              
              <button
                onClick={handleLogout}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '0.5rem',
                  padding: '0.75rem 1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1rem' 
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              textAlign: 'center'
            }}>
              <Calendar size={32} style={{ marginBottom: '0.5rem' }} />
              <div style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{bookings.length}</div>
              <div style={{ opacity: 0.9 }}>Total Bookings</div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              textAlign: 'center'
            }}>
              <CheckCircle size={32} style={{ marginBottom: '0.5rem' }} />
              <div style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{upcomingBookings.length}</div>
              <div style={{ opacity: 0.9 }}>Upcoming Events</div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              textAlign: 'center'
            }}>
              <DollarSign size={32} style={{ marginBottom: '0.5rem' }} />
              <div style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>₹{totalSpent.toLocaleString()}</div>
              <div style={{ opacity: 0.9 }}>Total Spent</div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              textAlign: 'center'
            }}>
              <Star size={32} style={{ marginBottom: '0.5rem' }} />
              <div style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{favorites.length}</div>
              <div style={{ opacity: 0.9 }}>Saved Venues</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          
          {/* My Bookings Section */}
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <h2 style={{ fontSize: '1.5rem', color: '#1f2937', margin: 0 }}>
                My Bookings
              </h2>
              <Link 
                to="/venues"
                style={{
                  background: '#667eea',
                  color: 'white',
                  borderRadius: '0.5rem',
                  padding: '0.75rem 1rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Plus size={18} />
                Book New Venue
              </Link>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
              {bookings.length === 0 ? (
                <div style={{
                  background: 'white',
                  borderRadius: '0.75rem',
                  padding: '3rem',
                  textAlign: 'center',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}>
                  <Calendar size={48} style={{ color: '#9ca3af', marginBottom: '1rem' }} />
                  <h3 style={{ color: '#6b7280', marginBottom: '0.5rem' }}>No bookings yet</h3>
                  <p style={{ color: '#9ca3af', marginBottom: '1.5rem' }}>
                    Start exploring venues and make your first booking
                  </p>
                  <Link 
                    to="/venues"
                    style={{
                      background: '#667eea',
                      color: 'white',
                      borderRadius: '0.5rem',
                      padding: '0.75rem 1.5rem',
                      textDecoration: 'none'
                    }}
                  >
                    Browse Venues
                  </Link>
                </div>
              ) : (
                bookings.map(booking => {
                  const statusConfig = getStatusConfig(booking.status);
                  const StatusIcon = statusConfig.icon;
                  
                  return (
                    <div key={booking.id} style={{
                      background: 'white',
                      borderRadius: '0.75rem',
                      padding: '1.5rem',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                      display: 'grid',
                      gridTemplateColumns: '150px 1fr auto',
                      gap: '1rem',
                      alignItems: 'center'
                    }}>
                      {/* Venue Image */}
                      <img 
                        src={booking.venueImage} 
                        alt={booking.venueName}
                        style={{
                          width: '150px',
                          height: '100px',
                          borderRadius: '0.5rem',
                          objectFit: 'cover'
                        }}
                      />

                      {/* Booking Info */}
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>
                            {booking.venueName}
                          </h3>
                          <span style={{
                            background: statusConfig.bg,
                            color: statusConfig.color,
                            padding: '0.25rem 0.5rem',
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}>
                            <StatusIcon size={12} />
                            {statusConfig.text}
                          </span>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <MapPin size={16} style={{ color: '#6b7280' }} />
                          <span style={{ color: '#6b7280', fontSize: '0.9rem' }}>{booking.venueLocation}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                          <span>📅 {new Date(booking.eventDate).toLocaleDateString()}</span>
                          <span>🎉 {booking.eventType}</span>
                          <span>👥 {booking.guests} guests</span>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem' }}>
                          <span style={{ color: '#1f2937', fontWeight: '600' }}>
                            Total: ₹{booking.amount.toLocaleString()}
                          </span>
                          {booking.advancePaid > 0 && (
                            <span style={{ color: '#16a34a' }}>
                              Paid: ₹{booking.advancePaid.toLocaleString()}
                            </span>
                          )}
                          {booking.amount - booking.advancePaid > 0 && (
                            <span style={{ color: '#dc2626' }}>
                              Due: ₹{(booking.amount - booking.advancePaid).toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <button style={{
                          background: '#f3f4f6',
                          border: 'none',
                          borderRadius: '0.375rem',
                          padding: '0.5rem',
                          cursor: 'pointer',
                          color: '#374151',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}>
                          <Eye size={16} />
                          View
                        </button>
                        
                        {booking.status === 'pending' && (
                          <button style={{
                            background: '#fee2e2',
                            border: 'none',
                            borderRadius: '0.375rem',
                            padding: '0.5rem',
                            cursor: 'pointer',
                            color: '#dc2626',
                            fontSize: '0.875rem'
                          }}>
                            Cancel
                          </button>
                        )}
                        
                        {booking.amount - booking.advancePaid > 0 && booking.status === 'confirmed' && (
                          <button style={{
                            background: '#dcfce7',
                            border: 'none',
                            borderRadius: '0.375rem',
                            padding: '0.5rem',
                            cursor: 'pointer',
                            color: '#16a34a',
                            fontSize: '0.875rem'
                          }}>
                            Pay Now
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Favorite Venues */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: '#1f2937', marginBottom: '1rem' }}>
                Favorite Venues
              </h3>
              
              {favorites.length === 0 ? (
                <div style={{
                  background: 'white',
                  borderRadius: '0.75rem',
                  padding: '2rem',
                  textAlign: 'center',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}>
                  <Star size={32} style={{ color: '#9ca3af', marginBottom: '0.5rem' }} />
                  <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                    No favorite venues yet
                  </p>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {favorites.map(venue => (
                    <div key={venue.id} style={{
                      background: 'white',
                      borderRadius: '0.75rem',
                      overflow: 'hidden',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                    }}>
                      <img 
                        src={venue.image} 
                        alt={venue.name}
                        style={{
                          width: '100%',
                          height: '120px',
                          objectFit: 'cover'
                        }}
                      />
                      <div style={{ padding: '1rem' }}>
                        <h4 style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', margin: 0, marginBottom: '0.25rem' }}>
                          {venue.name}
                        </h4>
                        <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0, marginBottom: '0.5rem' }}>
                          {venue.location}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#1f2937' }}>
                            ₹{venue.price.toLocaleString()}
                          </span>
                          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                            ⭐ {venue.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div>
              <h3 style={{ fontSize: '1.25rem', color: '#1f2937', marginBottom: '1rem' }}>
                Quick Actions
              </h3>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <Link 
                  to="/venues"
                  style={{
                    background: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.5rem',
                    padding: '0.75rem',
                    textAlign: 'left',
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'block'
                  }}
                >
                  🔍 Browse Venues
                </Link>
                <button style={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  padding: '0.75rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '0.9rem'
                }}>
                  👤 Edit Profile
                </button>
                <button style={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  padding: '0.75rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '0.9rem'
                }}>
                  💳 Payment Methods
                </button>
                <button style={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  padding: '0.75rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '0.9rem'
                }}>
                  📞 Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
