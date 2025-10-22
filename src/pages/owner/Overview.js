import React from 'react';
import './OwnerDashboard.css';

const Overview = ({
    ownerStats,
    setActiveTab,
    handleModalOpen
}) => {
    const statsData = [
        { title: 'Total Properties', value: ownerStats.totalProperties, icon: '🏢', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.1)' },
        { title: 'Active Managers', value: ownerStats.activeManagers, icon: '👥', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.1)' },
        { title: 'Monthly Revenue', value: ownerStats.monthlyRevenue, icon: '💰', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.1)' },
        { title: 'Total Bookings', value: ownerStats.totalBookings, icon: '📅', color: '#8b5cf6', bgColor: 'rgba(139, 92, 246, 0.1)' },
        { title: 'Booking Requests', value: ownerStats.pendingBookingRequests, icon: '📋', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.1)', clickable: true, onClick: () => setActiveTab('booking-requests') }
    ];

    const quickActions = [
        { icon: '🏢', title: 'Add Property', gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', onClick: () => handleModalOpen('add-property') },
        { icon: '👥', title: 'Create Manager', gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', onClick: () => handleModalOpen('create-manager') },
        { icon: '🎯', title: 'Create Offer', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', onClick: () => handleModalOpen('create-offer') },
        { icon: '🎉', title: 'Organize Event', gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', onClick: () => handleModalOpen('create-event') },
        { icon: '📋', title: 'Review Requests', gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', onClick: () => setActiveTab('booking-requests') }
    ];

    return (
        <div className="fade-in-up">
            {/* Stats Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {statsData.map((stat, index) => (
                    <div key={index} className="border-animation">
                        <div
                            className={`hover-lift shimmer-effect ${stat.clickable ? 'cursor-pointer' : ''}`}
                            style={{
                                padding: '2rem',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: stat.clickable ? 'pointer' : 'default'
                            }}
                            onClick={stat.onClick}
                        >
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginBottom: '1.5rem'
                            }}>
                                <div className="pulse-animation" style={{
                                    width: '60px',
                                    height: '60px',
                                    background: stat.bgColor,
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.75rem'
                                }}>{stat.icon}</div>
                            </div>

                            <div style={{
                                fontSize: '2.5rem',
                                fontWeight: '800',
                                color: stat.color,
                                marginBottom: '0.5rem',
                                letterSpacing: '0.025em'
                            }}>{stat.value}</div>

                            <div style={{
                                fontSize: '1.125rem',
                                color: '#1f2937',
                                fontWeight: '600'
                            }}>{stat.title}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                padding: '2rem',
                border: '1px solid #f1f5f9'
            }}>
                <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    marginBottom: '2rem',
                    color: '#1f2937'
                }}>Quick Actions</h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {quickActions.map((action, index) => (
                        <div
                            key={index}
                            className="hover-lift card-gradient"
                            onClick={action.onClick}
                            style={{
                                padding: '2rem',
                                background: action.gradient,
                                borderRadius: '16px',
                                cursor: 'pointer',
                                textAlign: 'center',
                                color: 'white',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{action.icon}</div>
                            <p style={{ fontWeight: '600', margin: '0', fontSize: '1rem' }}>{action.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Overview;