import React from 'react';
import { getSystemInfo } from '../utils/dashboardHelpers';

const Settings = ({
    platformName,
    setPlatformName,
    contactEmail,
    setContactEmail,
    onSaveSettings,
    onResetSettings
}) => {
    const systemInfo = getSystemInfo();

    return (
        <div className="fade-in-up">
            <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '2rem'
            }}>⚙️ System Settings</h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '2rem'
            }}>
                {/* General Settings */}
                <div className="hover-lift" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f1f5f9'
                }}>
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#1f2937',
                        marginBottom: '2rem'
                    }}>🔧 General Settings</h3>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '2rem'
                    }}>
                        <div>
                            <label style={{
                                display: 'block',
                                fontWeight: '600',
                                marginBottom: '0.5rem',
                                color: '#1f2937'
                            }}>Platform Name</label>
                            <input
                                type="text"
                                value={platformName}
                                onChange={(e) => setPlatformName(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '2px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'block',
                                fontWeight: '600',
                                marginBottom: '0.5rem',
                                color: '#1f2937'
                            }}>Contact Email</label>
                            <input
                                type="email"
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '2px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* System Information */}
                <div className="hover-lift" style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f1f5f9'
                }}>
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#1f2937',
                        marginBottom: '2rem'
                    }}>📊 System Information</h3>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        {systemInfo.map((info, index) => (
                            <div key={index} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '0.75rem 0',
                                borderBottom: index < systemInfo.length - 1 ? '1px solid #f1f5f9' : 'none'
                            }}>
                                <span style={{
                                    fontSize: '0.925rem',
                                    color: '#6b7280',
                                    fontWeight: '500'
                                }}>{info.label}</span>
                                <span style={{
                                    fontSize: '0.925rem',
                                    fontWeight: '600',
                                    color: info.color || '#1f2937'
                                }}>{info.value}</span>
                            </div>
                        ))}
                    </div>

                    <div style={{
                        marginTop: '2rem',
                        display: 'flex',
                        gap: '1rem'
                    }}>
                        <button
                            onClick={onSaveSettings}
                            className="hover-lift"
                            style={{
                                flex: 1,
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                border: 'none',
                                color: 'white',
                                padding: '0.875rem 1rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                fontSize: '0.925rem',
                                fontFamily: 'inherit'
                            }}
                        >Save Changes</button>
                        <button
                            onClick={onResetSettings}
                            className="hover-lift"
                            style={{
                                flex: 1,
                                background: 'transparent',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                padding: '0.875rem 1rem',
                                cursor: 'pointer',
                                fontSize: '0.925rem',
                                fontWeight: '500',
                                color: '#6b7280'
                            }}
                        >Reset</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;