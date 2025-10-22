import React from 'react';
import Modal from '../../../components/common/Modal';

const CreateManagerModal = ({
    isOpen,
    onClose,
    managerData,
    setManagerData,
    handleSubmit,
    properties
}) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="👥 Create Manager Account" size="md">
            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Full Name *
                        </label>
                        <input
                            type="text"
                            value={managerData.name}
                            onChange={(e) => setManagerData(prev => ({ ...prev, name: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Email Address *
                        </label>
                        <input
                            type="email"
                            value={managerData.email}
                            onChange={(e) => setManagerData(prev => ({ ...prev, email: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="john@example.com"
                        />
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Phone Number *
                        </label>
                        <input
                            type="tel"
                            value={managerData.phone}
                            onChange={(e) => setManagerData(prev => ({ ...prev, phone: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="+91-9876543210"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Username *
                        </label>
                        <input
                            type="text"
                            value={managerData.username}
                            onChange={(e) => setManagerData(prev => ({ ...prev, username: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="johndoe"
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Password *
                    </label>
                    <input
                        type="password"
                        value={managerData.password}
                        onChange={(e) => setManagerData(prev => ({ ...prev, password: e.target.value }))}
                        required
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontFamily: 'inherit'
                        }}
                        placeholder="Enter secure password"
                    />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Assign Properties
                    </label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {properties.map((property) => (
                            <label key={property.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={managerData.assignedProperties.includes(property.name)}
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            setManagerData(prev => ({
                                                ...prev,
                                                assignedProperties: [...prev.assignedProperties, property.name]
                                            }));
                                        } else {
                                            setManagerData(prev => ({
                                                ...prev,
                                                assignedProperties: prev.assignedProperties.filter(p => p !== property.name)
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
                        Create Manager
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default CreateManagerModal;
