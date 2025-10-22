import React from 'react';

const MyPropertyDetailsModal = ({ isOpen, onClose, selectedProperty }) => {
    if (!isOpen || !selectedProperty) return null;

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
                        My Property Details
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
                    background: '#10b981',
                    color: 'white',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    display: 'inline-block',
                    marginBottom: '1rem'
                }}>Active Property</div>

                <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }}>
                    {selectedProperty.image}
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                        {selectedProperty.name}
                    </h3>
                    <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>📍 {selectedProperty.location}</p>
                    <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>👥 Capacity: {selectedProperty.capacity}</p>
                    <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#10b981' }}>₹{selectedProperty.price}/day</p>
                </div>

                <div style={{
                    background: '#f9fafb',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                        Performance Stats
                    </h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>Total Bookings:</span>
                        <span style={{ fontWeight: '600', color: '#1f2937' }}>5</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#6b7280' }}>Commission Earned:</span>
                        <span style={{ fontWeight: '600', color: '#10b981' }}>₹15,000</span>
                    </div>
                </div>

                <div style={{
                    background: '#f9fafb',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                        Amenities
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {selectedProperty.amenities?.map((amenity, index) => (
                            <span key={index} style={{
                                background: 'white',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '6px',
                                fontSize: '0.85rem',
                                color: '#6b7280'
                            }}>
                                {amenity}
                            </span>
                        )) || <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>No amenities listed</span>}
                    </div>
                </div>

                <button
                    onClick={onClose}
                    style={{
                        width: '100%',
                        background: '#667eea',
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

export default MyPropertyDetailsModal;