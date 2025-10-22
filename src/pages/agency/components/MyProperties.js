import React from 'react';

const MyProperties = ({ dummyProperties, onViewDetails }) => {
    return (
        <div className="fade-in-up">
            <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                📋 My Selected Properties
            </h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem'
            }}>
                {dummyProperties.slice(0, 2).map((property) => (
                    <div key={property.id} className="hover-lift" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        border: '2px solid #10b981'
                    }}>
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
                            {property.image}
                        </div>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                            {property.name}
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>
                            📍 {property.location}
                        </p>

                        <div style={{
                            background: '#f9fafb',
                            padding: '1rem',
                            borderRadius: '8px',
                            marginBottom: '1rem'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: '#6b7280' }}>Total Bookings:</span>
                                <span style={{ fontWeight: '600', color: '#1f2937' }}>5</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#6b7280' }}>Commission Earned:</span>
                                <span style={{ fontWeight: '600', color: '#10b981' }}>₹15,000</span>
                            </div>
                        </div>

                        <button
                            onClick={() => onViewDetails(property)}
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
                        >
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyProperties;