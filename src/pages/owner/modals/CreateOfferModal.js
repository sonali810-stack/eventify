import React from 'react';
import Modal from '../../../components/common/Modal';

const CreateOfferModal = ({
    isOpen,
    onClose,
    offerData,
    setOfferData,
    handleSubmit,
    properties
}) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="🎯 Create New Offer" size="md">
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Offer Title *
                    </label>
                    <input
                        type="text"
                        value={offerData.title}
                        onChange={(e) => setOfferData(prev => ({ ...prev, title: e.target.value }))}
                        required
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontFamily: 'inherit'
                        }}
                        placeholder="Weekend Special Offer"
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Discount *
                        </label>
                        <input
                            type="text"
                            value={offerData.discount}
                            onChange={(e) => setOfferData(prev => ({ ...prev, discount: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="20%"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Valid From *
                        </label>
                        <input
                            type="date"
                            value={offerData.validFrom}
                            onChange={(e) => setOfferData(prev => ({ ...prev, validFrom: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Valid Till *
                        </label>
                        <input
                            type="date"
                            value={offerData.validTill}
                            onChange={(e) => setOfferData(prev => ({ ...prev, validTill: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Applicable Properties
                    </label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {properties.map((property) => (
                            <label key={property.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={offerData.applicableProperties?.includes(property.name) || false}
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            setOfferData(prev => ({
                                                ...prev,
                                                applicableProperties: [...(prev.applicableProperties || []), property.name]
                                            }));
                                        } else {
                                            setOfferData(prev => ({
                                                ...prev,
                                                applicableProperties: (prev.applicableProperties || []).filter(p => p !== property.name)
                                            }));
                                        }
                                    }}
                                    style={{ width: '16px', height: '16px' }}
                                />
                                <span style={{ fontSize: '0.9rem', color: '#1f2937' }}>{property.name}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Description *
                    </label>
                    <textarea
                        value={offerData.description}
                        onChange={(e) => setOfferData(prev => ({ ...prev, description: e.target.value }))}
                        required
                        rows={3}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontFamily: 'inherit',
                            resize: 'vertical'
                        }}
                        placeholder="Describe your offer..."
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button
                        type="button"
                        onClick={onClose}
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
                        Create Offer
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default CreateOfferModal;
