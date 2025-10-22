import React from 'react';
import Modal from '../../../components/common/Modal';

const PropertyDetailsModal = ({
    isOpen,
    onClose,
    property
}) => {
    if (!property) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="🏢 Property Details" size="lg">
            <div>
                <div style={{
                    width: '100%',
                    height: '300px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    marginBottom: '2rem'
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

                <h3 style={{
                    fontSize: '1.75rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '1rem'
                }}>{property.name}</h3>

                <p style={{
                    color: '#6b7280',
                    fontSize: '1rem',
                    marginBottom: '2rem'
                }}>📍 {property.location}</p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    gap: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    <div style={{
                        background: '#f8fafc',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                            Capacity
                        </div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937' }}>
                            {property.capacity} guests
                        </div>
                    </div>
                    <div style={{
                        background: '#f8fafc',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                            Price per Day
                        </div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#10b981' }}>
                            ₹{property.pricePerDay.toLocaleString()}
                        </div>
                    </div>
                    <div style={{
                        background: '#f8fafc',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                            Type
                        </div>
                        <div style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937' }}>
                            {property.type}
                        </div>
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                        Description
                    </h4>
                    <p style={{ color: '#6b7280', fontSize: '1rem', lineHeight: '1.6' }}>
                        {property.description}
                    </p>
                </div>

                <div>
                    <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                        Amenities
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                        {property.amenities.map((amenity, i) => (
                            <span key={i} style={{
                                background: '#667eea20',
                                color: '#667eea',
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.875rem',
                                fontWeight: '500'
                            }}>{amenity}</span>
                        ))}
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default PropertyDetailsModal;
