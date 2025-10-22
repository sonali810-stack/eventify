import React from 'react';

const MyProperties = ({
    properties,
    setShowAddPropertyModal,
    handleEditProperty,
    handleViewPropertyDetails
}) => {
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
                }}>🏢 My Properties</h2>
                <button
                    className="hover-lift"
                    onClick={() => setShowAddPropertyModal(true)}
                    style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '0.925rem',
                        fontFamily: 'inherit'
                    }}
                >
                    + Add Property
                </button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem'
            }}>
                {properties.map((property) => (
                    <div key={property.id} className="hover-lift card-gradient" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '2rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #f1f5f9'
                    }}>
                        {/* Property Image */}
                        <div style={{
                            width: '100%',
                            height: '200px',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            marginBottom: '1.5rem'
                        }}>
                            <img
                                src={property.images[0]}
                                alt={property.name}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover'
                                }}
                            />
                        </div>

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
                            }}>{property.name}</h3>
                            <span style={{
                                background: '#10b98120',
                                color: '#10b981',
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.825rem',
                                fontWeight: '600'
                            }}>{property.availability}</span>
                        </div>

                        <p style={{
                            color: '#6b7280',
                            fontSize: '0.925rem',
                            marginBottom: '1rem'
                        }}>📍 {property.location}</p>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '1rem',
                            marginBottom: '1.5rem',
                            padding: '1rem',
                            background: '#f8fafc',
                            borderRadius: '8px'
                        }}>
                            <div>
                                <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Capacity</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1f2937' }}>{property.capacity} guests</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Price per Day</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#10b981' }}>₹{property.pricePerDay.toLocaleString()}</div>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Amenities</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {property.amenities.map((amenity, i) => (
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

                        <div style={{
                            display: 'flex',
                            gap: '1rem'
                        }}>
                            <button
                                onClick={() => handleEditProperty(property)}
                                className="hover-lift"
                                style={{
                                    flex: 1,
                                    background: 'transparent',
                                    border: '2px solid #e5e7eb',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: '500',
                                    color: '#6b7280'
                                }}
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleViewPropertyDetails(property)}
                                className="hover-lift"
                                style={{
                                    flex: 1,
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
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyProperties;
