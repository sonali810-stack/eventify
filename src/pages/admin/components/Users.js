import React from 'react';
import { getStatusColor } from '../utils/dashboardHelpers';

const Users = ({ userData }) => {
    return (
        <div className="fade-in-up">
            <div style={{
                marginBottom: '2rem'
            }}>
                <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0'
                }}>👥 User Management</h2>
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
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>User</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Email</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Role</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Joined</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userData.map((user, index) => (
                                <tr key={index} className="hover-lift" style={{
                                    borderBottom: '1px solid #f8fafc',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer'
                                }}>
                                    <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'white',
                                            fontWeight: '600'
                                        }}>{user.name[0]}</div>
                                        <div>
                                            <div style={{ fontWeight: '600', color: '#1f2937' }}>{user.name}</div>
                                            <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>{user.phone}</div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem', color: '#6b7280' }}>{user.email}</td>
                                    <td style={{ padding: '1rem', color: '#1f2937', fontWeight: '500' }}>{user.role}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            background: getStatusColor(user.status) + '20',
                                            color: getStatusColor(user.status),
                                            padding: '0.5rem 1rem',
                                            borderRadius: '20px',
                                            fontSize: '0.825rem',
                                            fontWeight: '600'
                                        }}>{user.status}</span>
                                    </td>
                                    <td style={{ padding: '1rem', color: '#6b7280' }}>{new Date(user.joined).toLocaleDateString('en-IN')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Users;