import React from 'react';
import { getEarningsStats, getRecentTransactions } from '../utils/dashboardHelpers';

const Earnings = () => {
    const earningsStats = getEarningsStats();
    const recentTransactions = getRecentTransactions();

    return (
        <div className="fade-in-up">
            <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                💰 Earnings Overview
            </h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {earningsStats.map((stat, index) => (
                    <div key={index} className="hover-lift" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '2rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        textAlign: 'center',
                        transition: 'all 0.3s ease'
                    }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{stat.icon}</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', color: stat.color, marginBottom: '0.5rem' }}>
                            {stat.value}
                        </div>
                        <div style={{ fontSize: '0.925rem', color: '#6b7280', fontWeight: '500' }}>{stat.title}</div>
                    </div>
                ))}
            </div>

            <div className="hover-lift" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
            }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937', marginBottom: '1.5rem' }}>
                    Recent Transactions
                </h3>

                {recentTransactions.map((transaction, idx) => (
                    <div key={idx} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1rem',
                        background: '#f9fafb',
                        borderRadius: '8px',
                        marginBottom: '0.75rem'
                    }}>
                        <div>
                            <div style={{ fontWeight: '600', color: '#1f2937', marginBottom: '0.25rem' }}>
                                {transaction.event}
                            </div>
                            <div style={{ fontSize: '0.85rem', color: '#6b7280' }}>{transaction.date}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: '700', color: '#10b981', marginBottom: '0.25rem' }}>
                                {transaction.amount}
                            </div>
                            <div style={{
                                fontSize: '0.75rem',
                                color: transaction.status === 'Received' ? '#10b981' : '#f59e0b',
                                fontWeight: '600'
                            }}>{transaction.status}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Earnings;