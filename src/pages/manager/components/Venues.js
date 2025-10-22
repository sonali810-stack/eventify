import React from 'react';
import { formatCurrency, getStatusColor } from '../utils/dashboardHelpers';

const Venues = ({ venuesData, onViewDetails }) => {
    console.log('Manager Venues component UPDATED loaded with props:', {
        venuesData: venuesData?.length,
        onViewDetails: typeof onViewDetails,
        hasOnViewDetails: !!onViewDetails,
        timestamp: new Date().toISOString()
    });

    if (!onViewDetails) {
        console.error('onViewDetails function is missing in Venues component props!');
    }

    return (
        <div className="fade-in-up">
            <div style={{
                marginBottom: '2rem'
            }}>
                <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0'
                }}>🏢 Venue Management</h2>
            </div>

            {/* Venues Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {venuesData.map((venue) => (
                    <div key={venue.id} className="manager-card hover-lift">
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1rem'
                        }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    margin: '0 0 0.5rem 0'
                                }}>{venue.name}</h3>
                                <p style={{
                                    color: '#6b7280',
                                    fontSize: '0.925rem',
                                    margin: '0 0 0.5rem 0',
                                    lineHeight: '1.5'
                                }}>{venue.description}</p>
                                <p style={{
                                    color: '#6b7280',
                                    fontSize: '0.8rem',
                                    margin: '0'
                                }}>📍 {venue.location}</p>
                            </div>
                            <span className="status-badge" style={{
                                background: `${getStatusColor(venue.status)}20`,
                                color: getStatusColor(venue.status),
                                marginLeft: '1rem'
                            }}>{venue.status}</span>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '1rem',
                            marginBottom: '1.5rem'
                        }}>
                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Capacity</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    fontSize: '0.925rem'
                                }}>{venue.capacity} guests</div>
                            </div>

                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Type</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    fontSize: '0.925rem'
                                }}>{venue.type}</div>
                            </div>

                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Price/Day</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#10b981',
                                    fontSize: '0.925rem'
                                }}>{formatCurrency(venue.pricePerDay)}</div>
                            </div>

                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Rating</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#f59e0b',
                                    fontSize: '0.925rem'
                                }}>⭐ {venue.rating}</div>
                            </div>
                        </div>

                        {/* Amenities */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.5rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em'
                            }}>Amenities</div>
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem'
                            }}>
                                {venue.amenities.map((amenity, index) => (
                                    <span key={index} style={{
                                        background: '#667eea20',
                                        color: '#667eea',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '12px',
                                        fontSize: '0.75rem',
                                        fontWeight: '500'
                                    }}>
                                        {amenity}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            paddingTop: '1rem',
                            borderTop: '1px solid #f1f5f9'
                        }}>
                            <div>
                                <span style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280'
                                }}>Bookings: </span>
                                <span style={{
                                    fontSize: '0.8rem',
                                    fontWeight: '600',
                                    color: '#1f2937'
                                }}>{venue.bookings}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    onClick={() => {
                                        console.log('Manager Venues button clicked, calling onViewDetails with:', venue);
                                        if (typeof onViewDetails === 'function') {
                                            onViewDetails(venue);
                                        } else {
                                            console.error('onViewDetails is not a function!', typeof onViewDetails);
                                            alert(`onViewDetails is not a function! Type: ${typeof onViewDetails}`);
                                        }
                                    }}
                                    className="action-button"
                                    style={{
                                        padding: '0.5rem 1rem',
                                        fontSize: '0.8rem'
                                    }}
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Venue Statistics */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem'
            }}>
                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🏢</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#3b82f6',
                        marginBottom: '0.25rem'
                    }}>{venuesData.length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Total Venues</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#10b981',
                        marginBottom: '0.25rem'
                    }}>{venuesData.filter(v => v.status === 'Available').length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Available</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👥</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#8b5cf6',
                        marginBottom: '0.25rem'
                    }}>{venuesData.reduce((sum, venue) => sum + venue.capacity, 0)}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Total Capacity</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⭐</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#f59e0b',
                        marginBottom: '0.25rem'
                    }}>{(venuesData.reduce((sum, venue) => sum + venue.rating, 0) / venuesData.length).toFixed(1)}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Avg Rating</div>
                </div>
            </div>
        </div>
    );
};

export default Venues;