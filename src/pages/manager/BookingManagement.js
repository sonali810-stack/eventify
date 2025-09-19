import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
  Filter,
  Search,
  Download
} from 'lucide-react';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock booking data - replace with API call
    const mockBookings = [
      {
        id: 1,
        bookingId: 'BK001',
        customerName: 'John Smith',
        customerEmail: 'john@example.com',
        customerPhone: '9876543210',
        venueName: 'Grand Ballroom Palace',
        eventDate: '2025-10-15',
        eventType: 'Wedding',
        guests: 300,
        amount: 50000,
        advancePaid: 15000,
        status: 'confirmed',
        bookingDate: '2025-09-10',
        specialRequests: 'Vegetarian catering preferred'
      },
      {
        id: 2,
        bookingId: 'BK002',
        customerName: 'Sarah Johnson',
        customerEmail: 'sarah@example.com',
        customerPhone: '9876543211',
        venueName: 'Sunset Garden Resort',
        eventDate: '2025-10-22',
        eventType: 'Corporate Event',
        guests: 150,
        amount: 30000,
        advancePaid: 0,
        status: 'pending',
        bookingDate: '2025-09-15',
        specialRequests: 'Need AV equipment'
      },
      {
        id: 3,
        bookingId: 'BK003',
        customerName: 'Tech Corp Ltd',
        customerEmail: 'events@techcorp.com',
        customerPhone: '9876543212',
        venueName: 'Corporate Hub Center',
        eventDate: '2025-11-05',
        eventType: 'Conference',
        guests: 500,
        amount: 75000,
        advancePaid: 25000,
        status: 'confirmed',
        bookingDate: '2025-09-12',
        specialRequests: 'Multiple breakout rooms needed'
      },
      {
        id: 4,
        bookingId: 'BK004',
        customerName: 'Mike Wilson',
        customerEmail: 'mike@example.com',
        customerPhone: '9876543213',
        venueName: 'Grand Ballroom Palace',
        eventDate: '2025-09-25',
        eventType: 'Birthday Party',
        guests: 100,
        amount: 25000,
        advancePaid: 25000,
        status: 'cancelled',
        bookingDate: '2025-09-01',
        specialRequests: 'Decoration included'
      }
    ];

    setTimeout(() => {
      setBookings(mockBookings);
      setFilteredBookings(mockBookings);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter bookings based on search and filters
  useEffect(() => {
    let filtered = bookings;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(booking =>
        booking.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.bookingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.venueName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(booking => booking.status === statusFilter);
    }

    // Date filter
    if (dateFilter !== 'all') {
      const today = new Date();
      filtered = filtered.filter(booking => {
        const eventDate = new Date(booking.eventDate);
        switch (dateFilter) {
          case 'today':
            return eventDate.toDateString() === today.toDateString();
          case 'week':
            const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
            return eventDate >= today && eventDate <= weekFromNow;
          case 'month':
            return eventDate.getMonth() === today.getMonth() && eventDate.getFullYear() === today.getFullYear();
          default:
            return true;
        }
      });
    }

    setFilteredBookings(filtered);
  }, [bookings, searchQuery, statusFilter, dateFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return { bg: '#dcfce7', color: '#16a34a', icon: CheckCircle };
      case 'pending':
        return { bg: '#fef3c7', color: '#d97706', icon: AlertCircle };
      case 'cancelled':
        return { bg: '#fee2e2', color: '#dc2626', icon: XCircle };
      default:
        return { bg: '#f3f4f6', color: '#6b7280', icon: AlertCircle };
    }
  };

  const handleStatusUpdate = (bookingId, newStatus) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: newStatus }
          : booking
      )
    );
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh' 
      }}>
        Loading bookings...
      </div>
    );
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <Link 
            to="/agent/dashboard"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#667eea',
              textDecoration: 'none',
              marginBottom: '1rem'
            }}
          >
            <ArrowLeft size={20} />
            Back to Dashboard
          </Link>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '2rem', color: '#1f2937', margin: 0 }}>
                Booking Management
              </h1>
              <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>
                Manage all your venue bookings
              </p>
            </div>
            
            <button style={{
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              padding: '0.75rem 1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Download size={18} />
              Export Data
            </button>
          </div>
        </div>

        {/* Filters */}
        <div style={{
          background: 'white',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '1rem', alignItems: 'end' }}>
            {/* Search */}
            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
                Search Bookings
              </label>
              <div style={{ position: 'relative' }}>
                <Search size={20} style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#9ca3af'
                }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by customer, booking ID, or venue"
                  style={{
                    width: '100%',
                    padding: '0.75rem 0.75rem 0.75rem 3rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.5rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem',
                  boxSizing: 'border-box'
                }}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {/* Date Filter */}
            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
                Event Date
              </label>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem',
                  boxSizing: 'border-box'
                }}
              >
                <option value="all">All Dates</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>

            {/* Results Count */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>
                {filteredBookings.length}
              </div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                Total Bookings
              </div>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div style={{
          background: 'white',
          borderRadius: '0.75rem',
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          {filteredBookings.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#6b7280' }}>
              <Calendar size={48} style={{ marginBottom: '1rem' }} />
              <p>No bookings found matching your filters.</p>
            </div>
          ) : (
            <div>
              {/* Table Header */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr auto',
                gap: '1rem',
                padding: '1rem 1.5rem',
                background: '#f9fafb',
                borderBottom: '1px solid #e5e7eb',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#374151'
              }}>
                <div>Booking ID</div>
                <div>Customer & Venue</div>
                <div>Event Date</div>
                <div>Amount</div>
                <div>Status</div>
                <div>Actions</div>
              </div>

              {/* Table Rows */}
              {filteredBookings.map(booking => {
                const statusConfig = getStatusColor(booking.status);
                const StatusIcon = statusConfig.icon;
                
                return (
                  <div key={booking.id} style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr auto',
                    gap: '1rem',
                    padding: '1.5rem',
                    borderBottom: '1px solid #f3f4f6',
                    alignItems: 'center'
                  }}>
                    {/* Booking ID */}
                    <div>
                      <div style={{ fontWeight: '600', color: '#1f2937' }}>
                        {booking.bookingId}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        {new Date(booking.bookingDate).toLocaleDateString()}
                      </div>
                    </div>

                    {/* Customer & Venue */}
                    <div>
                      <div style={{ fontWeight: '600', color: '#1f2937', marginBottom: '0.25rem' }}>
                        {booking.customerName}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                        <Mail size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />
                        {booking.customerEmail}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                        <MapPin size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />
                        {booking.venueName}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        {booking.eventType} • {booking.guests} guests
                      </div>
                    </div>

                    {/* Event Date */}
                    <div>
                      <div style={{ fontWeight: '600', color: '#1f2937' }}>
                        {new Date(booking.eventDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        {new Date(booking.eventDate) > new Date() ? 'Upcoming' : 'Past'}
                      </div>
                    </div>

                    {/* Amount */}
                    <div>
                      <div style={{ fontWeight: '600', color: '#1f2937' }}>
                        ₹{booking.amount.toLocaleString()}
                      </div>
                      {booking.advancePaid > 0 && (
                        <div style={{ fontSize: '0.875rem', color: '#16a34a' }}>
                          ₹{booking.advancePaid.toLocaleString()} paid
                        </div>
                      )}
                      {booking.amount - booking.advancePaid > 0 && (
                        <div style={{ fontSize: '0.875rem', color: '#dc2626' }}>
                          ₹{(booking.amount - booking.advancePaid).toLocaleString()} due
                        </div>
                      )}
                    </div>

                    {/* Status */}
                    <div>
                      <span style={{
                        background: statusConfig.bg,
                        color: statusConfig.color,
                        padding: '0.375rem 0.75rem',
                        borderRadius: '0.375rem',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.375rem'
                      }}>
                        <StatusIcon size={14} />
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {booking.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                            style={{
                              background: '#dcfce7',
                              color: '#16a34a',
                              border: 'none',
                              borderRadius: '0.375rem',
                              padding: '0.5rem',
                              cursor: 'pointer',
                              fontSize: '0.875rem'
                            }}
                            title="Confirm Booking"
                          >
                            ✓
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                            style={{
                              background: '#fee2e2',
                              color: '#dc2626',
                              border: 'none',
                              borderRadius: '0.375rem',
                              padding: '0.5rem',
                              cursor: 'pointer',
                              fontSize: '0.875rem'
                            }}
                            title="Cancel Booking"
                          >
                            ✗
                          </button>
                        </>
                      )}
                      <button
                        style={{
                          background: '#f3f4f6',
                          color: '#374151',
                          border: 'none',
                          borderRadius: '0.375rem',
                          padding: '0.5rem',
                          cursor: 'pointer',
                          fontSize: '0.875rem'
                        }}
                        title="View Details"
                      >
                        👁️
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingManagement;
