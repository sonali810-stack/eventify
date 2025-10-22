import React from 'react';
import { getSettingsData } from '../utils/dashboardHelpers';

const Settings = ({ onUpdateProfile, onSavePreferences, onChangePassword }) => {
    const settingsData = getSettingsData();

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
                }}>⚙️ Settings & Profile</h2>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem'
            }}>
                {/* Profile Information */}
                <div className="manager-card">
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#1f2937',
                        marginBottom: '2rem'
                    }}>👤 Profile Information</h3>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem'
                    }}>
                        <div>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#374151',
                                marginBottom: '0.5rem'
                            }}>Full Name</label>
                            <input
                                type="text"
                                defaultValue={settingsData.profile.name}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '8px',
                                    fontSize: '0.925rem',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#374151',
                                marginBottom: '0.5rem'
                            }}>Email Address</label>
                            <input
                                type="email"
                                defaultValue={settingsData.profile.email}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '8px',
                                    fontSize: '0.925rem',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#374151',
                                marginBottom: '0.5rem'
                            }}>Phone Number</label>
                            <input
                                type="tel"
                                defaultValue={settingsData.profile.phone}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '8px',
                                    fontSize: '0.925rem',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <button
                            className="action-button"
                            onClick={onUpdateProfile}
                            style={{
                                alignSelf: 'flex-start'
                            }}
                        >
                            Update Profile
                        </button>
                    </div>
                </div>

                {/* Preferences */}
                <div className="manager-card">
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#1f2937',
                        marginBottom: '2rem'
                    }}>🔔 Preferences</h3>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem'
                    }}>
                        <div>
                            <h4 style={{
                                fontSize: '1rem',
                                fontWeight: '600',
                                color: '#374151',
                                marginBottom: '1rem'
                            }}>Notifications</h4>
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.75rem'
                            }}>
                                {[
                                    { key: 'email', label: 'Email Notifications', checked: settingsData.preferences.notifications.email },
                                    { key: 'sms', label: 'SMS Notifications', checked: settingsData.preferences.notifications.sms },
                                    { key: 'push', label: 'Push Notifications', checked: settingsData.preferences.notifications.push }
                                ].map((item) => (
                                    <label key={item.key} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        cursor: 'pointer'
                                    }}>
                                        <input
                                            type="checkbox"
                                            defaultChecked={item.checked}
                                            style={{
                                                width: '18px',
                                                height: '18px',
                                                accentColor: '#667eea'
                                            }}
                                        />
                                        <span style={{
                                            fontSize: '0.925rem',
                                            color: '#374151'
                                        }}>{item.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 style={{
                                fontSize: '1rem',
                                fontWeight: '600',
                                color: '#374151',
                                marginBottom: '1rem'
                            }}>Dashboard</h4>
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.75rem'
                            }}>
                                <label style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    cursor: 'pointer'
                                }}>
                                    <input
                                        type="checkbox"
                                        defaultChecked={settingsData.preferences.dashboard.autoRefresh}
                                        style={{
                                            width: '18px',
                                            height: '18px',
                                            accentColor: '#667eea'
                                        }}
                                    />
                                    <span style={{
                                        fontSize: '0.925rem',
                                        color: '#374151'
                                    }}>Auto-refresh data</span>
                                </label>

                                <label style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    cursor: 'pointer'
                                }}>
                                    <input
                                        type="checkbox"
                                        defaultChecked={settingsData.preferences.dashboard.compactMode}
                                        style={{
                                            width: '18px',
                                            height: '18px',
                                            accentColor: '#667eea'
                                        }}
                                    />
                                    <span style={{
                                        fontSize: '0.925rem',
                                        color: '#374151'
                                    }}>Compact mode</span>
                                </label>
                            </div>
                        </div>

                        <button
                            className="action-button"
                            onClick={onSavePreferences}
                            style={{
                                alignSelf: 'flex-start'
                            }}
                        >
                            Save Preferences
                        </button>
                    </div>
                </div>

                {/* Company Information */}
                <div className="manager-card">
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#1f2937',
                        marginBottom: '2rem'
                    }}>🏢 Company Information</h3>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        <div>
                            <span style={{
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#6b7280'
                            }}>Company Name</span>
                            <p style={{
                                margin: '0.25rem 0 0 0',
                                fontSize: '0.925rem',
                                color: '#1f2937'
                            }}>{settingsData.company.name}</p>
                        </div>

                        <div>
                            <span style={{
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#6b7280'
                            }}>Address</span>
                            <p style={{
                                margin: '0.25rem 0 0 0',
                                fontSize: '0.925rem',
                                color: '#1f2937'
                            }}>{settingsData.company.address}</p>
                        </div>

                        <div>
                            <span style={{
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#6b7280'
                            }}>Phone</span>
                            <p style={{
                                margin: '0.25rem 0 0 0',
                                fontSize: '0.925rem',
                                color: '#1f2937'
                            }}>{settingsData.company.phone}</p>
                        </div>

                        <div>
                            <span style={{
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#6b7280'
                            }}>Website</span>
                            <p style={{
                                margin: '0.25rem 0 0 0',
                                fontSize: '0.925rem',
                                color: '#3b82f6'
                            }}>{settingsData.company.website}</p>
                        </div>
                    </div>
                </div>

                {/* Account Information */}
                <div className="manager-card">
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#1f2937',
                        marginBottom: '2rem'
                    }}>🔐 Account Security</h3>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem'
                    }}>
                        <div>
                            <span style={{
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#6b7280'
                            }}>Role</span>
                            <p style={{
                                margin: '0.25rem 0 0 0',
                                fontSize: '0.925rem',
                                color: '#1f2937'
                            }}>{settingsData.profile.role}</p>
                        </div>

                        <div>
                            <span style={{
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                color: '#6b7280'
                            }}>Experience</span>
                            <p style={{
                                margin: '0.25rem 0 0 0',
                                fontSize: '0.925rem',
                                color: '#1f2937'
                            }}>{settingsData.profile.experience}</p>
                        </div>

                        <button
                            onClick={onChangePassword}
                            style={{
                                padding: '0.75rem 1.5rem',
                                background: 'rgba(239, 68, 68, 0.1)',
                                color: '#ef4444',
                                border: '1px solid rgba(239, 68, 68, 0.2)',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '0.925rem',
                                fontWeight: '600',
                                fontFamily: 'inherit',
                                alignSelf: 'flex-start'
                            }}
                        >
                            Change Password
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;