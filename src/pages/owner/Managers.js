import React from 'react';

const Managers = ({
    managers,
    setShowCreateManagerModal,
    handleEditManager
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
                }}>👥 Manager Management</h2>
                <button
                    className="hover-lift"
                    onClick={() => setShowCreateManagerModal(true)}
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
                    + Create Manager
                </button>
            </div>

            <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                border: '1px solid #f1f5f9'
            }}>
                <div style={{ overflow: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Manager</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Email</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Phone</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Assigned Properties</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {managers.map((manager, index) => (
                                <tr key={index} className="hover-lift" style={{ borderBottom: '1px solid #f8fafc' }}>
                                    <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{
                                            width: '40px', height: '40px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'white', fontWeight: '600'
                                        }}>{manager.name[0]}</div>
                                        <span style={{ fontWeight: '500', color: '#1f2937' }}>{manager.name}</span>
                                    </td>
                                    <td style={{ padding: '1rem', color: '#6b7280' }}>{manager.email}</td>
                                    <td style={{ padding: '1rem', color: '#6b7280' }}>{manager.phone}</td>
                                    <td style={{ padding: '1rem', color: '#1f2937' }}>{manager.assignedProperties.join(', ')}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            background: '#10b98120', color: '#10b981',
                                            padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.825rem', fontWeight: '600'
                                        }}>{manager.status}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <button
                                            onClick={() => handleEditManager(manager)}
                                            className="hover-lift"
                                            style={{
                                                background: 'rgba(102, 126, 234, 0.1)',
                                                border: '1px solid #667eea',
                                                borderRadius: '6px',
                                                padding: '0.5rem 0.75rem',
                                                cursor: 'pointer',
                                                fontSize: '0.825rem',
                                                color: '#667eea',
                                                fontWeight: '500'
                                            }}
                                        >Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Managers;
