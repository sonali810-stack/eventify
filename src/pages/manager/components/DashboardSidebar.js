import React from 'react';
import { getMenuItems } from '../utils/dashboardHelpers';

const DashboardSidebar = ({ activeTab, setActiveTab, onLogout, managerStats }) => {
    const menuItems = getMenuItems();

    return (
        <div className="slide-in-left" style={{
            width: '280px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRight: '1px solid rgba(0, 0, 0, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '4px 0 24px rgba(0, 0, 0, 0.1)'
        }}>
            {/* Logo Section */}
            <div style={{
                padding: '2rem',
                borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
            }}>
                <div className="hover-glow" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    cursor: 'pointer'
                }}>
                    <div style={{
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
                    }}>
                        <span style={{ fontSize: '1.8rem', filter: 'brightness(0) invert(1)' }}>🎉</span>
                    </div>
                    <div>
                        <h2 style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            margin: '0',
                            color: '#1f2937',
                            letterSpacing: '0.025em'
                        }}>Eventify</h2>
                        <p style={{
                            fontSize: '0.875rem',
                            color: '#6b7280',
                            margin: '0',
                            fontWeight: '500'
                        }}>Manager Dashboard</p>
                    </div>
                </div>
            </div>

            {/* Navigation Menu */}
            <div style={{ flex: 1, padding: '1rem 0', overflow: 'auto' }}>
                {menuItems.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className="menu-item"
                        style={{
                            margin: '0.25rem 1rem',
                            padding: '0.875rem 1rem',
                            cursor: 'pointer',
                            background: activeTab === item.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                            color: activeTab === item.id ? 'white' : '#4b5563',
                            borderRadius: '12px',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            fontWeight: activeTab === item.id ? '600' : '500',
                            fontSize: '0.925rem',
                            transform: activeTab === item.id ? 'translateX(4px)' : 'translateX(0)',
                            boxShadow: activeTab === item.id ? '0 8px 25px rgba(102, 126, 234, 0.3)' : 'none'
                        }}
                    >
                        <span style={{
                            fontSize: '1.25rem',
                            opacity: activeTab === item.id ? 1 : 0.7,
                            transition: 'all 0.3s ease'
                        }}>{item.icon}</span>
                        <span style={{ flex: 1 }}>{item.label}</span>
                        {item.id === 'bookings' && (
                            <span style={{
                                background: activeTab === item.id ? 'rgba(255, 255, 255, 0.2)' : 'rgba(102, 126, 234, 0.1)',
                                color: activeTab === item.id ? 'white' : '#667eea',
                                padding: '0.25rem 0.5rem',
                                borderRadius: '6px',
                                fontSize: '0.75rem',
                                fontWeight: '600',
                                minWidth: '20px',
                                textAlign: 'center'
                            }}>{managerStats?.activeBookings || 12}</span>
                        )}
                    </div>
                ))}
            </div>

            {/* User Profile & Logout */}
            <div style={{ padding: '1rem', borderTop: '1px solid rgba(0, 0, 0, 0.1)' }}>
                <div className="card-gradient hover-lift" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    borderRadius: '12px',
                    cursor: 'pointer'
                }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: '600',
                        fontSize: '1rem'
                    }}>
                        {localStorage.getItem('managerUsername')?.charAt(0).toUpperCase() || 'M'}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{
                            fontWeight: '600',
                            color: '#1f2937',
                            fontSize: '0.9rem'
                        }}>{localStorage.getItem('managerUsername') || 'Manager'}</div>
                        <div style={{
                            fontSize: '0.8rem',
                            color: '#6b7280'
                        }}>Event Manager</div>
                    </div>
                </div>

                <button
                    onClick={onLogout}
                    className="hover-lift"
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: '#ef4444',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '0.925rem',
                        transition: 'all 0.3s ease',
                        fontFamily: 'inherit'
                    }}
                >
                    🚪 Logout
                </button>
            </div>
        </div>
    );
};

export default DashboardSidebar;