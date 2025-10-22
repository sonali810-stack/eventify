import React from 'react';
import { getStatusColor, formatCurrency } from '../utils/dashboardHelpers';

const VenueDetailsModal = ({ isOpen, onClose, selectedVenue }) => {
    if (!isOpen || !selectedVenue) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                maxWidth: '600px',
                width: '90%',
                maxHeight: '80vh',
                overflow: 'auto'
            }} onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: 0 }}>
                        🏢 Venue Details
                    </h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '1.5rem',
                            cursor: 'pointer',
                            color: '#6b7280'
                        }}
                    >×</button>
                </div>

                <div style={{
                    background: getStatusColor(selectedVenue.status) + '20',
                    color: getStatusColor(selectedVenue.status),
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.825rem',
                    fontWeight: '600',
                    display: 'inline-block',
                    marginBottom: '1rem'
                }}>{selectedVenue.status}</div>

                <h3 style={{
                    fontSize: '1.3rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '1rem'
                }}>{selectedVenue.name}</h3>

                <div style={{
                    background: '#f9fafb',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    marginBottom: '1rem'
                }}>
                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>📍</span>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Location</div>
                                <div style={{ fontWeight: '600', color: '#1f2937' }}>{selectedVenue.location}</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>🏢</span>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Type</div>
                                <div style={{ fontWeight: '600', color: '#1f2937' }}>{selectedVenue.type}</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>👥</span>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Capacity</div>
                                <div style={{ fontWeight: '600', color: '#1f2937' }}>{selectedVenue.capacity} guests</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>💰</span>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Price</div>
                                <div style={{ fontWeight: '600', color: '#10b981' }}>{formatCurrency(selectedVenue.pricePerDay)}/day</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>👤</span>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Owner</div>
                                <div style={{ fontWeight: '600', color: '#1f2937' }}>{selectedVenue.owner}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{
                    background: '#f9fafb',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1.5rem'
                }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.75rem' }}>
                        Amenities
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {selectedVenue.amenities.map((amenity, i) => (
                            <span key={i} style={{
                                background: '#667eea20',
                                color: '#667eea',
                                padding: '0.35rem 0.75rem',
                                borderRadius: '15px',
                                fontSize: '0.825rem',
                                fontWeight: '500'
                            }}>
                                {amenity}
                            </span>
                        ))}
                    </div>
                </div>

                <button
                    onClick={onClose}
                    style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontFamily: 'inherit'
                    }}
                >Close</button>
            </div>
        </div>
    );
};

export default VenueDetailsModal;