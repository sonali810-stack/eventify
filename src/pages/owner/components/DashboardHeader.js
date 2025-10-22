import React from 'react';
import '../OwnerDashboard.css';

const DashboardHeader = ({ activeTab, ownerStats, handleModalOpen }) => {
    return (
        <header className="slide-in-right" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            padding: '1.5rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <h1 style={{
                    fontSize: '1.875rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0',
                    textTransform: 'capitalize',
                    letterSpacing: '0.025em'
                }}>
                    {activeTab.replace('-', ' ')}
                </h1>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'rgba(102, 126, 234, 0.05)',
                    padding: '0.5rem 1rem',
                    borderRadius: '25px',
                    border: '1px solid rgba(102, 126, 234, 0.1)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <span style={{ fontSize: '0.875rem', color: '#667eea', marginRight: '0.5rem' }}>🌟</span>
                    <span style={{ fontSize: '0.875rem', color: '#667eea', fontWeight: '600' }}>
                        Premium Owner
                    </span>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                {/* Search Bar */}
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        placeholder="Search properties, managers..."
                        style={{
                            padding: '0.75rem 1rem 0.75rem 3rem',
                            border: '2px solid rgba(102, 126, 234, 0.1)',
                            borderRadius: '25px',
                            width: '320px',
                            background: 'rgba(255, 255, 255, 0.8)',
                            backdropFilter: 'blur(10px)',
                            fontSize: '0.925rem',
                            transition: 'all 0.3s ease',
                            outline: 'none'
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#667eea';
                            e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(102, 126, 234, 0.1)';
                            e.target.style.boxShadow = 'none';
                        }}
                    />
                    <span style={{
                        position: 'absolute',
                        left: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#9ca3af',
                        fontSize: '1.25rem'
                    }}>🔍</span>
                </div>

                {/* Notifications */}
                <div style={{ position: 'relative' }}>
                    <button className="hover-lift" style={{
                        background: 'rgba(102, 126, 234, 0.1)',
                        border: 'none',
                        padding: '0.75rem',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative'
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>🔔</span>
                        {ownerStats.pendingBookingRequests > 0 && (
                            <div className="notification-badge" style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-5px',
                                background: '#ef4444',
                                color: 'white',
                                borderRadius: '50%',
                                width: '24px',
                                height: '24px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.75rem',
                                fontWeight: '600',
                                boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)'
                            }}>
                                {ownerStats.pendingBookingRequests}
                            </div>
                        )}
                    </button>
                </div>

                {/* Quick Actions */}
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => handleModalOpen('add-property')}
                        className="hover-lift"
                        style={{
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem 1rem',
                            borderRadius: '12px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.875rem',
                            transition: 'all 0.3s ease',
                            fontFamily: 'inherit'
                        }}
                    >
                        <span>🏢</span>
                        Add Property
                    </button>
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;
