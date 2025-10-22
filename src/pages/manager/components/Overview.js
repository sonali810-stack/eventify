import React from 'react';
import { formatCurrency, formatNumber } from '../utils/dashboardHelpers';

const Overview = ({ managerStats, analyticsData }) => {
    const overviewStats = [
        {
            title: 'Total Properties',
            value: managerStats.totalProperties,
            icon: '🏢',
            color: '#3B82F6',
            bgColor: 'rgba(59, 130, 246, 0.1)',
            change: '+2 this month',
            changeType: 'positive'
        },
        {
            title: 'Active Bookings',
            value: managerStats.activeBookings,
            icon: '📅',
            color: '#10B981',
            bgColor: 'rgba(16, 185, 129, 0.1)',
            change: '+18%',
            changeType: 'positive'
        },
        {
            title: 'Today\'s Bookings',
            value: managerStats.todaysBookings,
            icon: '🎯',
            color: '#F59E0B',
            bgColor: 'rgba(245, 158, 11, 0.1)',
            change: 'On track',
            changeType: 'neutral'
        },
        {
            title: 'Monthly Revenue',
            value: formatCurrency(managerStats.totalRevenue),
            icon: '💰',
            color: '#8B5CF6',
            bgColor: 'rgba(139, 92, 246, 0.1)',
            change: '+25%',
            changeType: 'positive'
        }
    ];

    return (
        <div className="fade-in-up">
            {/* Stats Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {overviewStats.map((stat, index) => (
                    <div key={index} className="border-animation">
                        <div className="hover-lift shimmer-effect" style={{
                            padding: '2rem',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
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

                                <div style={{
                                    background: stat.changeType === 'positive' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(156, 163, 175, 0.1)',
                                    color: stat.changeType === 'positive' ? '#10b981' : '#6b7280',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '20px',
                                    fontSize: '0.875rem',
                                    fontWeight: '700',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem'
                                }}>
                                    <span>{stat.changeType === 'positive' ? '↗' : '→'}</span>
                                    {stat.change}
                                </div>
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

            {/* Property Performance */}
            <div className="hover-lift manager-card" style={{ marginBottom: '2rem' }}>
                <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '2rem'
                }}>🏢 Property Performance</h3>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {analyticsData.propertyPerformance.map((property, index) => (
                        <div key={index} className="card-gradient" style={{
                            padding: '1.5rem',
                            borderRadius: '12px',
                            border: '1px solid #f1f5f9'
                        }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '1rem'
                            }}>
                                <h4 style={{
                                    fontSize: '1.125rem',
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    margin: '0'
                                }}>{property.name}</h4>
                                <div style={{
                                    background: property.occupancy > 80 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                    color: property.occupancy > 80 ? '#10b981' : '#f59e0b',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '12px',
                                    fontSize: '0.75rem',
                                    fontWeight: '600'
                                }}>{property.occupancy}%</div>
                            </div>

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: '0.75rem'
                            }}>
                                <span style={{ color: '#6b7280', fontSize: '0.925rem' }}>Bookings</span>
                                <span style={{ fontWeight: '600', color: '#1f2937' }}>{property.bookings}</span>
                            </div>

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}>
                                <span style={{ color: '#6b7280', fontSize: '0.925rem' }}>Revenue</span>
                                <span style={{ fontWeight: '600', color: '#10b981' }}>{formatCurrency(property.revenue)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Stats */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem'
            }}>
                <div className="hover-lift manager-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📈</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#10b981',
                        marginBottom: '0.25rem'
                    }}>{managerStats.avgOccupancy}%</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Avg Occupancy</div>
                </div>

                <div className="hover-lift manager-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔔</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#f59e0b',
                        marginBottom: '0.25rem'
                    }}>{managerStats.pendingEventNotifications}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Pending Notifications</div>
                </div>

                <div className="hover-lift manager-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📊</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#3b82f6',
                        marginBottom: '0.25rem'
                    }}>{managerStats.monthlyBookings}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Monthly Bookings</div>
                </div>
            </div>
        </div>
    );
};

export default Overview;