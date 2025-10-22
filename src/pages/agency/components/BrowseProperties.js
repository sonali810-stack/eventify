import React from 'react';

const BrowseProperties = ({ dummyProperties, onSelectProperty }) => {
    return (
        <div className="fade-in-up">
            <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                🏢 Browse Properties
            </h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem'
            }}>
                {dummyProperties.map((property) => (
                    <div key={property.id} className="hover-lift" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #f1f5f9',
                        transition: 'all 0.3s ease'
                    }}>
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
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '0.75rem',
                            marginBottom: '1rem'
                        }}>
                            <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Capacity</div>
                                <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937' }}>
                                    {property.capacity} guests
                                </div>
                            </div>
                            <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Commission</div>
                                <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#10b981' }}>
                                    {property.commission}
                                </div>
                            </div>
                        </div>

                        <div style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>
                            <strong>Price:</strong> {property.pricePerDay}/day
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                            {property.amenities.map((amenity, idx) => (
                                <span key={idx} style={{
                                    background: '#e0e7ff',
                                    color: '#667eea',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '6px',
                                    fontSize: '0.75rem',
                                    fontWeight: '500'
                                }}>{amenity}</span>
                            ))}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ color: '#f59e0b' }}>⭐</span>
                                <span style={{ fontWeight: '600', color: '#1f2937' }}>{property.rating}</span>
                            </div>
                            <button
                                onClick={() => onSelectProperty(property)}
                                style={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '8px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    fontFamily: 'inherit'
                                }}
                            >
                                Select Property
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BrowseProperties;