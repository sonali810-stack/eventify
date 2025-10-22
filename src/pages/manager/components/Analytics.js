import React from 'react';
import { formatCurrency } from '../utils/dashboardHelpers';

const Analytics = ({ analyticsData, managerStats }) => {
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
                }}>📈 Analytics & Reports</h2>
            </div>

            {/* Monthly Bookings Chart */}
            <div className="manager-card" style={{ marginBottom: '2rem' }}>
                <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '2rem'
                }}>Monthly Booking Trends</h3>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {analyticsData.monthlyBookings.map((month, index) => (
                        <div key={month.month} className="stats-card" style={{ textAlign: 'center' }}>
                            <div style={{
                                fontSize: '1.125rem',
                                fontWeight: '600',
                                color: '#6b7280',
                                marginBottom: '0.5rem'
                            }}>{month.month}</div>
                            <div style={{
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                color: '#3b82f6',
                                marginBottom: '0.25rem'
                            }}>{month.bookings}</div>
                            <div style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.5rem'
                            }}>Bookings</div>
                            <div style={{
                                fontSize: '1rem',
                                fontWeight: '600',
                                color: '#10b981'
                            }}>{formatCurrency(month.revenue)}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Customer Satisfaction */}
            <div className="manager-card" style={{ marginBottom: '2rem' }}>
                <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '2rem'
                }}>Customer Satisfaction</h3>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 2fr',
                    gap: '2rem',
                    alignItems: 'center'
                }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{
                            fontSize: '4rem',
                            fontWeight: '800',
                            color: '#f59e0b',
                            marginBottom: '0.5rem'
                        }}>⭐ {analyticsData.customerSatisfaction.rating}</div>
                        <div style={{
                            fontSize: '1.125rem',
                            color: '#6b7280',
                            fontWeight: '500'
                        }}>Average Rating</div>
                        <div style={{
                            fontSize: '0.925rem',
                            color: '#9ca3af',
                            marginTop: '0.5rem'
                        }}>Based on {analyticsData.customerSatisfaction.totalReviews} reviews</div>
                    </div>

                    <div>
                        {Object.entries(analyticsData.customerSatisfaction.breakdown).map(([stars, count]) => (
                            <div key={stars} style={{
                                display: 'flex',
                                alignItems: 'center',
                                marginBottom: '0.75rem'
                            }}>
                                <div style={{
                                    width: '40px',
                                    fontSize: '0.925rem',
                                    color: '#6b7280',
                                    fontWeight: '500'
                                }}>{stars} ⭐</div>
                                <div style={{
                                    flex: 1,
                                    height: '8px',
                                    background: '#f1f5f9',
                                    borderRadius: '4px',
                                    margin: '0 1rem',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        width: `${(count / analyticsData.customerSatisfaction.totalReviews) * 100}%`,
                                        height: '100%',
                                        background: stars >= 4 ? '#10b981' : stars >= 3 ? '#f59e0b' : '#ef4444',
                                        borderRadius: '4px'
                                    }}></div>
                                </div>
                                <div style={{
                                    width: '40px',
                                    textAlign: 'right',
                                    fontSize: '0.875rem',
                                    color: '#6b7280',
                                    fontWeight: '500'
                                }}>{count}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Key Metrics */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem'
            }}>
                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💰</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#10b981',
                        marginBottom: '0.25rem'
                    }}>{formatCurrency(managerStats.totalRevenue)}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Total Revenue</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📊</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#3b82f6',
                        marginBottom: '0.25rem'
                    }}>{managerStats.avgOccupancy}%</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Average Occupancy</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📅</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#8b5cf6',
                        marginBottom: '0.25rem'
                    }}>{managerStats.monthlyBookings}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Monthly Bookings</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⭐</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#f59e0b',
                        marginBottom: '0.25rem'
                    }}>{analyticsData.customerSatisfaction.rating}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Customer Rating</div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;