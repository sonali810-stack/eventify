import React from 'react';

const ProfileSecurity = ({
    profileData,
    setProfileData,
    securitySettings,
    ownerStats,
    bookingRequests,
    handleProfileUpdate,
    handleSecurityToggle,
    handlePasswordChange,
    handleSetup2FA,
    handleViewActivityLog,
    handleDownloadData
}) => {
    return (
        <div className="fade-in-up">
            <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '2rem'
            }}>👤 Profile & Security</h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '2rem'
            }}>
                {/* Profile Information */}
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
                        marginBottom: '2rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        📝 Profile Information
                    </h3>

                    <form onSubmit={handleProfileUpdate}>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '2rem',
                            marginBottom: '2rem'
                        }}>
                            <div>
                                <label style={{
                                    display: 'block',
                                    fontWeight: '600',
                                    marginBottom: '0.5rem',
                                    color: '#1f2937'
                                }}>Full Name</label>
                                <input
                                    type="text"
                                    value={profileData.fullName}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, fullName: e.target.value }))}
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
                                <label style={{
                                    display: 'block',
                                    fontWeight: '600',
                                    marginBottom: '0.5rem',
                                    color: '#1f2937'
                                }}>Email Address</label>
                                <input
                                    type="email"
                                    value={profileData.email}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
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
                                <label style={{
                                    display: 'block',
                                    fontWeight: '600',
                                    marginBottom: '0.5rem',
                                    color: '#1f2937'
                                }}>Phone Number</label>
                                <input
                                    type="tel"
                                    value={profileData.phone}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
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
                                <label style={{
                                    display: 'block',
                                    fontWeight: '600',
                                    marginBottom: '0.5rem',
                                    color: '#1f2937'
                                }}>Address</label>
                                <input
                                    type="text"
                                    value={profileData.address}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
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

                        <h4 style={{
                            fontSize: '1.25rem',
                            fontWeight: '600',
                            color: '#1f2937',
                            marginBottom: '1rem'
                        }}>Business Information</h4>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '2rem',
                            marginBottom: '2rem'
                        }}>
                            <div>
                                <label style={{
                                    display: 'block',
                                    fontWeight: '600',
                                    marginBottom: '0.5rem',
                                    color: '#1f2937'
                                }}>Business Name</label>
                                <input
                                    type="text"
                                    value={profileData.businessName}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, businessName: e.target.value }))}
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
                                <label style={{
                                    display: 'block',
                                    fontWeight: '600',
                                    marginBottom: '0.5rem',
                                    color: '#1f2937'
                                }}>GST Number</label>
                                <input
                                    type="text"
                                    value={profileData.gstNumber}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, gstNumber: e.target.value }))}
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
                                <label style={{
                                    display: 'block',
                                    fontWeight: '600',
                                    marginBottom: '0.5rem',
                                    color: '#1f2937'
                                }}>PAN Number</label>
                                <input
                                    type="text"
                                    value={profileData.panNumber}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, panNumber: e.target.value }))}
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
                                <label style={{
                                    display: 'block',
                                    fontWeight: '600',
                                    marginBottom: '0.5rem',
                                    color: '#1f2937'
                                }}>Bank Account</label>
                                <input
                                    type="text"
                                    value={profileData.bankAccount}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, bankAccount: e.target.value }))}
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

                        <div style={{ textAlign: 'right' }}>
                            <button
                                type="submit"
                                className="hover-lift"
                                style={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    border: 'none',
                                    color: 'white',
                                    padding: '0.875rem 2rem',
                                    borderRadius: '12px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    fontFamily: 'inherit'
                                }}
                            >
                                💾 Update Profile
                            </button>
                        </div>
                    </form>
                </div>

                {/* Security Settings */}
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
                        marginBottom: '2rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        🔐 Security Settings
                    </h3>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: '1.5rem',
                        marginBottom: '2rem'
                    }}>
                        {[
                            { key: 'twoFactorAuth', label: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account' },
                            { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive important updates via email' },
                            { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Get instant notifications on your mobile' },
                            { key: 'loginAlerts', label: 'Login Alerts', desc: 'Get notified when someone logs into your account' },
                            { key: 'dataBackup', label: 'Automatic Data Backup', desc: 'Automatically backup your data daily' }
                        ].map((setting) => (
                            <div key={setting.key} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1.5rem',
                                background: '#f8fafc',
                                borderRadius: '12px',
                                border: '1px solid #e5e7eb'
                            }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        fontSize: '1rem',
                                        fontWeight: '600',
                                        color: '#1f2937',
                                        marginBottom: '0.25rem'
                                    }}>{setting.label}</div>
                                    <div style={{
                                        fontSize: '0.875rem',
                                        color: '#6b7280'
                                    }}>{setting.desc}</div>
                                </div>
                                <div
                                    className="hover-lift"
                                    onClick={() => handleSecurityToggle(setting.key)}
                                    style={{
                                        width: '60px',
                                        height: '32px',
                                        background: securitySettings[setting.key] ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : '#e5e7eb',
                                        borderRadius: '16px',
                                        position: 'relative',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <div style={{
                                        width: '28px',
                                        height: '28px',
                                        background: 'white',
                                        borderRadius: '50%',
                                        position: 'absolute',
                                        top: '2px',
                                        left: securitySettings[setting.key] ? '30px' : '2px',
                                        transition: 'all 0.3s ease',
                                        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
                                    }}></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Quick Security Actions */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1rem'
                    }}>
                        <button
                            className="hover-lift"
                            onClick={handlePasswordChange}
                            style={{
                                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '0.875rem',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.925rem',
                                fontFamily: 'inherit'
                            }}
                        >
                            🔑 Change Password
                        </button>

                        <button
                            className="hover-lift"
                            onClick={handleSetup2FA}
                            style={{
                                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '0.875rem',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.925rem',
                                fontFamily: 'inherit'
                            }}
                        >
                            📱 Setup 2FA
                        </button>

                        <button
                            className="hover-lift"
                            onClick={handleViewActivityLog}
                            style={{
                                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '0.875rem',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.925rem',
                                fontFamily: 'inherit'
                            }}
                        >
                            📊 Activity Log
                        </button>

                        <button
                            className="hover-lift"
                            onClick={handleDownloadData}
                            style={{
                                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '0.875rem',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.925rem',
                                fontFamily: 'inherit'
                            }}
                        >
                            💾 Download Data
                        </button>
                    </div>
                </div>

                {/* Account Statistics */}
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
                        marginBottom: '2rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        📈 Account Statistics
                    </h3>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1.5rem'
                    }}>
                        {[
                            { icon: '📅', label: 'Account Age', value: '8 months' },
                            { icon: '🏢', label: 'Properties Listed', value: ownerStats.totalProperties },
                            { icon: '💰', label: 'Total Earnings', value: '₹2,45,000' },
                            { icon: '⭐', label: 'Average Rating', value: '4.8/5' },
                            { icon: '👥', label: 'Managers Created', value: ownerStats.activeManagers },
                            { icon: '📋', label: 'Requests Handled', value: bookingRequests.length }
                        ].map((stat, index) => (
                            <div key={index} className="card-gradient hover-lift" style={{
                                padding: '1.5rem',
                                borderRadius: '12px',
                                textAlign: 'center',
                                border: '1px solid #f1f5f9'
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
                </div>
            </div>
        </div>
    );
};

export default ProfileSecurity;
