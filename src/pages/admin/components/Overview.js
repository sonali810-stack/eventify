import React from 'react';
import { getOverviewStats, getSystemOverviewItems } from '../utils/dashboardHelpers';

const Overview = ({ stats }) => {
    const overviewStats = getOverviewStats(stats);
    const systemOverviewItems = getSystemOverviewItems();

    return (
        <div className="fade-in-up">
            {/* Top Stats Cards */}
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
                                    background: stat.changeType === 'positive' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                    color: stat.changeType === 'positive' ? '#10b981' : '#ef4444',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '20px',
                                    fontSize: '0.875rem',
                                    fontWeight: '700',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem'
                                }}>
                                    <span>{stat.changeType === 'positive' ? '↗' : '↘'}</span>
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
                                marginBottom: '0.5rem',
                                fontWeight: '600'
                            }}>{stat.title}</div>

                            <div style={{
                                fontSize: '0.925rem',
                                color: '#6b7280',
                                fontWeight: '500'
                            }}>{stat.subtitle}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* System Overview */}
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
                }}>System Overview</h3>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {systemOverviewItems.map((item, index) => (
                        <div key={index} className="card-gradient hover-lift" style={{
                            padding: '1.5rem',
                            borderRadius: '12px',
                            textAlign: 'center',
                            border: '1px solid #f1f5f9'
                        }}>
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                            <div style={{
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                color: item.color,
                                marginBottom: '0.25rem'
                            }}>{item.value}</div>
                            <div style={{
                                fontSize: '0.9rem',
                                color: '#6b7280',
                                fontWeight: '500'
                            }}>{item.title}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Overview;