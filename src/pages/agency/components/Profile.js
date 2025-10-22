import React from 'react';
import { getProfileStats } from '../utils/dashboardHelpers';

const Profile = ({ agencyData }) => {
    const profileStats = getProfileStats();

    return (
        <div className="fade-in-up">
            <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                👤 Agency Profile
            </h2>

            <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s ease'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem'
                    }}>🏢</div>
                    <div>
                        <h3 style={{
                            fontSize: '1.4rem',
                            fontWeight: '600',
                            color: '#1f2937',
                            margin: '0 0 0.5rem 0'
                        }}>{agencyData?.organizationName || 'Event Pro Agency'}</h3>
                        <p style={{
                            fontSize: '1rem',
                            color: '#6b7280',
                            margin: '0 0 0.25rem 0'
                        }}>{agencyData?.email || 'agency@eventify.com'}</p>
                        <p style={{
                            fontSize: '0.9rem',
                            color: '#9ca3af',
                            margin: '0'
                        }}>@{agencyData?.username || 'agency_user'} • +91 {agencyData?.phone || 'XXXXXXXXXX'}</p>
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {profileStats.map((stat) => (
                        <div key={stat.label} className="card-gradient hover-lift" style={{
                            padding: '1.5rem',
                            borderRadius: '12px',
                            textAlign: 'center',
                            transition: 'all 0.3s ease'
                        }}>
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                            <div style={{
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                color: '#1f2937',
                                marginBottom: '0.25rem'
                            }}>{stat.value}</div>
                            <div style={{
                                fontSize: '0.9rem',
                                color: '#6b7280',
                                fontWeight: '500'
                            }}>{stat.label}</div>
                        </div>
                    ))}
                </div>

                {agencyData?.registrationDate && (
                    <div style={{
                        marginTop: '2rem',
                        padding: '1rem',
                        background: '#f9fafb',
                        borderRadius: '12px',
                        textAlign: 'center'
                    }}>
                        <p style={{
                            fontSize: '0.9rem',
                            color: '#6b7280',
                            margin: '0'
                        }}>
                            Member since {new Date(agencyData.registrationDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;