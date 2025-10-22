import React from 'react';
import { getStatusColor, formatCurrency } from '../utils/dashboardHelpers';

const Venues = ({ venueData, onViewVenueDetails }) => {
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

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem'
            }}>
                {venueData.map((venue, index) => (
                    <div key={venue.id} className="hover-lift card-gradient" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '2rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #f1f5f9'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1rem'
                        }}>
                            <h3 style={{
                                fontSize: '1.25rem',
                                fontWeight: '700',
                                color: '#1f2937',
                                margin: '0'
                            }}>{venue.name}</h3>
                            <span style={{
                                background: getStatusColor(venue.status) + '20',
                                color: getStatusColor(venue.status),
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.825rem',
                                fontWeight: '600'
                            }}>{venue.status}</span>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr',
                            gap: '0.75rem',
                            marginBottom: '1.5rem',
                            fontSize: '0.925rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ color: '#6b7280' }}>📍</span>
                                <span style={{ color: '#1f2937', fontWeight: '500' }}>{venue.location}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ color: '#6b7280' }}>🏢</span>
                                <span style={{ color: '#1f2937', fontWeight: '500' }}>{venue.type}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ color: '#6b7280' }}>👥</span>
                                <span style={{ color: '#1f2937', fontWeight: '500' }}>{venue.capacity} guests</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ color: '#6b7280' }}>💰</span>
                                <span style={{ color: '#10b981', fontWeight: '600' }}>{formatCurrency(venue.pricePerDay)}/day</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ color: '#6b7280' }}>👤</span>
                                <span style={{ color: '#1f2937', fontWeight: '500' }}>{venue.owner}</span>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Amenities</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {venue.amenities.map((amenity, i) => (
                                    <span key={i} style={{
                                        background: '#667eea20',
                                        color: '#667eea',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '15px',
                                        fontSize: '0.825rem',
                                        fontWeight: '500'
                                    }}>{amenity}</span>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => onViewVenueDetails(venue)}
                            className="hover-lift"
                            style={{
                                width: '100%',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                border: 'none',
                                color: 'white',
                                borderRadius: '8px',
                                padding: '0.75rem',
                                cursor: 'pointer',
                                fontSize: '0.875rem',
                                fontWeight: '600'
                            }}
                        >
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Venues;