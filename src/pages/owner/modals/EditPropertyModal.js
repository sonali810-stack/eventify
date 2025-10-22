import React from 'react';
import Modal from '../../../components/common/Modal';
import { propertyTypes } from '../utils/dashboardHelpers';

const EditPropertyModal = ({
    isOpen,
    onClose,
    propertyData,
    setPropertyData,
    handleSubmit,
    handleImageUpload,
    removeImage
}) => {
    const handleClose = () => {
        setPropertyData({
            name: '', location: '', capacity: '', pricePerDay: '', description: '',
            type: '', amenities: [], images: []
        });
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="✏️ Edit Property" size="lg">
            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Property Name *
                        </label>
                        <input
                            type="text"
                            value={propertyData.name}
                            onChange={(e) => setPropertyData(prev => ({ ...prev, name: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="Grand Celebration Hall"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Location *
                        </label>
                        <input
                            type="text"
                            value={propertyData.location}
                            onChange={(e) => setPropertyData(prev => ({ ...prev, location: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="Mumbai, Maharashtra"
                        />
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Capacity (guests) *
                        </label>
                        <input
                            type="number"
                            value={propertyData.capacity}
                            onChange={(e) => setPropertyData(prev => ({ ...prev, capacity: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="300"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Price per Day (₹) *
                        </label>
                        <input
                            type="number"
                            value={propertyData.pricePerDay}
                            onChange={(e) => setPropertyData(prev => ({ ...prev, pricePerDay: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="50000"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Property Type *
                        </label>
                        <select
                            value={propertyData.type}
                            onChange={(e) => setPropertyData(prev => ({ ...prev, type: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                        >
                            <option value="">Select Type</option>
                            {propertyTypes.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Description *
                    </label>
                    <textarea
                        value={propertyData.description}
                        onChange={(e) => setPropertyData(prev => ({ ...prev, description: e.target.value }))}
                        required
                        rows={4}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontFamily: 'inherit',
                            resize: 'vertical'
                        }}
                        placeholder="Describe your property..."
                    />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Property Images
                    </label>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontFamily: 'inherit'
                        }}
                    />
                    {propertyData.images.length > 0 && (
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                            {propertyData.images.map((image, index) => (
                                <div key={index} style={{ position: 'relative' }}>
                                    <img
                                        src={image}
                                        alt={`Property ${index + 1}`}
                                        style={{
                                            width: '100px',
                                            height: '100px',
                                            objectFit: 'cover',
                                            borderRadius: '8px'
                                        }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        style={{
                                            position: 'absolute',
                                            top: '-8px',
                                            right: '-8px',
                                            background: '#ef4444',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '50%',
                                            width: '24px',
                                            height: '24px',
                                            cursor: 'pointer',
                                            fontSize: '12px'
                                        }}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button
                        type="button"
                        onClick={handleClose}
                        style={{
                            background: 'transparent',
                            border: '2px solid #e5e7eb',
                            color: '#6b7280',
                            padding: '0.875rem 2rem',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontFamily: 'inherit'
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="hover-lift"
                        style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            border: 'none',
                            color: 'white',
                            padding: '0.875rem 2rem',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontFamily: 'inherit'
                        }}
                    >
                        Update Property
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default EditPropertyModal;
