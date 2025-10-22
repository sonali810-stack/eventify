import React from 'react';

const BookingRequests = ({
    bookingRequests,
    activeFilter,
    setActiveFilter,
    getStatusColor,
    handleApproveBooking,
    handleRejectBooking
}) => {
    const filteredBookingRequests = bookingRequests.filter(request =>
        activeFilter === 'all' ? true : request.status === activeFilter
    );

    return (
        <div className="fade-in-up">
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
            }}>
                <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0'
                }}>📋 Booking Requests</h2>
                <button className="hover-lift" style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '0.925rem',
                    fontFamily: 'inherit'
                }}>
                    📊 Export Report
                </button>
            </div>

            {/* Filter Tabs */}
            <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1rem',
                marginBottom: '2rem',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                border: '1px solid #f1f5f9'
            }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {[
                        { id: 'all', label: 'All Requests', count: bookingRequests.length },
                        { id: 'pending', label: 'Pending', count: bookingRequests.filter(r => r.status === 'pending').length },
                        { id: 'approved', label: 'Approved', count: bookingRequests.filter(r => r.status === 'approved').length },
                        { id: 'rejected', label: 'Rejected', count: bookingRequests.filter(r => r.status === 'rejected').length }
                    ].map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            className="hover-lift"
                            style={{
                                background: activeFilter === filter.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                                color: activeFilter === filter.id ? 'white' : '#6b7280',
                                border: 'none',
                                padding: '0.75rem 1.5rem',
                                borderRadius: '8px',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                                textTransform: 'capitalize'
                            }}
                        >
                            {filter.label} ({filter.count})
                        </button>
                    ))}
                </div>
            </div>

            {/* Booking Requests */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
                gap: '2rem'
            }}>
                {filteredBookingRequests.map((request) => (
                    <div key={request.id} className="hover-lift card-gradient" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '2rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        border: `2px solid ${getStatusColor(request.status)}20`
                    }}>
                        {/* Header */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1.5rem'
                        }}>
                            <div>
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    fontWeight: '700',
                                    color: '#1f2937',
                                    margin: '0 0 0.5rem 0'
                                }}>{request.eventName}</h3>
                                <p style={{
                                    fontSize: '0.925rem',
                                    color: '#667eea',
                                    margin: '0',
                                    fontWeight: '600'
                                }}>#{request.id}</p>
                            </div>
                            <span style={{
                                background: getStatusColor(request.status) + '20',
                                color: getStatusColor(request.status),
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.825rem',
                                fontWeight: '600',
                                textTransform: 'capitalize'
                            }}>{request.status}</span>
                        </div>

                        {/* Agency Info */}
                        <div style={{
                            padding: '1rem',
                            background: '#f8fafc',
                            borderRadius: '8px',
                            marginBottom: '1.5rem'
                        }}>
                            <h4 style={{
                                fontSize: '1rem',
                                fontWeight: '600',
                                color: '#1f2937',
                                marginBottom: '0.5rem'
                            }}>📢 {request.agencyName}</h4>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 1fr',
                                gap: '0.5rem',
                                fontSize: '0.875rem',
                                color: '#6b7280'
                            }}>
                                <div><strong>Agent:</strong> {request.agentName}</div>
                                <div><strong>Email:</strong> {request.agentEmail}</div>
                                <div><strong>Phone:</strong> {request.agentPhone}</div>
                                <div><strong>Commission:</strong> {request.commission}</div>
                            </div>
                        </div>

                        {/* Event Details */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '1rem',
                            marginBottom: '1.5rem',
                            fontSize: '0.925rem'
                        }}>
                            <div>
                                <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Property</div>
                                <div style={{ color: '#1f2937', fontWeight: '600' }}>🏢 {request.propertyName}</div>
                            </div>
                            <div>
                                <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Event Type</div>
                                <div style={{ color: '#1f2937', fontWeight: '600' }}>🎉 {request.eventType}</div>
                            </div>
                            <div>
                                <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Date & Time</div>
                                <div style={{ color: '#1f2937', fontWeight: '600' }}>📅 {new Date(request.eventDate).toLocaleDateString('en-IN')} at {request.eventTime}</div>
                            </div>
                            <div>
                                <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Guests</div>
                                <div style={{ color: '#1f2937', fontWeight: '600' }}>👥 {request.guests} people</div>
                            </div>
                            <div>
                                <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Duration</div>
                                <div style={{ color: '#1f2937', fontWeight: '600' }}>⏰ {request.duration}</div>
                            </div>
                            <div>
                                <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Budget</div>
                                <div style={{ color: '#10b981', fontWeight: '700', fontSize: '1rem' }}>{request.budget}</div>
                            </div>
                        </div>

                        {/* Special Requirements */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ color: '#6b7280', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Special Requirements</div>
                            <div style={{
                                color: '#1f2937',
                                fontSize: '0.925rem',
                                padding: '0.75rem',
                                background: '#f8fafc',
                                borderRadius: '6px',
                                border: '1px solid #e5e7eb'
                            }}>{request.specialRequirements}</div>
                        </div>

                        {/* Request Date */}
                        <div style={{
                            fontSize: '0.825rem',
                            color: '#6b7280',
                            marginBottom: '1.5rem'
                        }}>
                            Requested on: {new Date(request.requestDate).toLocaleDateString('en-IN')}
                        </div>

                        {/* Action Buttons */}
                        {request.status === 'pending' ? (
                            <div style={{
                                display: 'flex',
                                gap: '1rem'
                            }}>
                                <button
                                    className="hover-lift"
                                    onClick={() => handleRejectBooking(request.id)}
                                    style={{
                                        flex: 1,
                                        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                        border: 'none',
                                        color: 'white',
                                        borderRadius: '8px',
                                        padding: '0.875rem',
                                        cursor: 'pointer',
                                        fontSize: '0.925rem',
                                        fontWeight: '600',
                                        fontFamily: 'inherit'
                                    }}
                                >
                                    ❌ Reject
                                </button>
                                <button
                                    className="hover-lift"
                                    onClick={() => handleApproveBooking(request.id)}
                                    style={{
                                        flex: 1,
                                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                        border: 'none',
                                        color: 'white',
                                        borderRadius: '8px',
                                        padding: '0.875rem',
                                        cursor: 'pointer',
                                        fontSize: '0.925rem',
                                        fontWeight: '600',
                                        fontFamily: 'inherit'
                                    }}
                                >
                                    ✅ Approve
                                </button>
                            </div>
                        ) : (
                            <div style={{
                                textAlign: 'center',
                                padding: '0.875rem',
                                background: getStatusColor(request.status) + '10',
                                color: getStatusColor(request.status),
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '0.925rem'
                            }}>
                                {request.status === 'approved' && '✅ Request Approved'}
                                {request.status === 'rejected' && '❌ Request Rejected'}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BookingRequests;
