import React from 'react';
import Modal from '../../../components/common/Modal';

const EditManagerModal = ({
    isOpen,
    onClose,
    managerData,
    setManagerData,
    handleSubmit
}) => {
    const handleClose = () => {
        setManagerData({ name: '', email: '', phone: '', username: '', password: '', assignedProperties: [] });
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="✏️ Edit Manager" size="md">
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Manager Name *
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
                        placeholder="Enter manager's full name"
                    />
                </div>

                <div style={{ marginBottom: '2rem' }}>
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
                        placeholder="manager@example.com"
                    />
                </div>

                <div style={{ marginBottom: '2rem' }}>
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
                        Update Manager
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default EditManagerModal;
