import React from 'react';
import { formatCurrency, getStatusColor } from '../utils/dashboardHelpers';

const Bookings = ({ bookingData, onViewDetails }) => {
    return (
        <div className="fade-in-up">
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
            }}>
                <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0'
                }}>📅 Booking Management</h2>
            </div>

            <div className="table-container">
                <div style={{ overflow: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Booking ID</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Event</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Customer</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Date & Time</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Status</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Amount</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookingData.map((booking, index) => (
                                <tr key={booking.id} style={{
                                    borderBottom: '1px solid #f1f5f9',
                                    transition: 'background 0.2s ease'
                                }} onMouseEnter={(e) => e.target.parentElement.style.background = '#f8fafc'}
                                    onMouseLeave={(e) => e.target.parentElement.style.background = 'white'}>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            fontWeight: '600',
                                            color: '#1f2937',
                                            fontSize: '0.925rem'
                                        }}>{booking.id}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div>
                                            <div style={{
                                                fontWeight: '600',
                                                color: '#1f2937',
                                                fontSize: '0.925rem',
                                                marginBottom: '0.25rem'
                                            }}>{booking.eventName}</div>
                                            <div style={{
                                                color: '#6b7280',
                                                fontSize: '0.8rem'
                                            }}>{booking.venue}</div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div>
                                            <div style={{
                                                fontWeight: '500',
                                                color: '#1f2937',
                                                fontSize: '0.925rem',
                                                marginBottom: '0.25rem'
                                            }}>{booking.customer}</div>
                                            <div style={{
                                                color: '#6b7280',
                                                fontSize: '0.8rem'
                                            }}>{booking.contact}</div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div>
                                            <div style={{
                                                fontWeight: '500',
                                                color: '#1f2937',
                                                fontSize: '0.925rem',
                                                marginBottom: '0.25rem'
                                            }}>{booking.date}</div>
                                            <div style={{
                                                color: '#6b7280',
                                                fontSize: '0.8rem'
                                            }}>{booking.time}</div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span className="status-badge" style={{
                                            background: `${getStatusColor(booking.status)}20`,
                                            color: getStatusColor(booking.status)
                                        }}>{booking.status}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            fontWeight: '600',
                                            color: '#10b981',
                                            fontSize: '0.925rem'
                                        }}>{formatCurrency(booking.amount)}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => onViewDetails(booking)}
                                                className="action-button"
                                                style={{
                                                    padding: '0.5rem 1rem',
                                                    fontSize: '0.8rem'
                                                }}
                                            >
                                                View
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Booking Summary */}
            <div style={{
                marginTop: '2rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem'
            }}>
                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#10b981',
                        marginBottom: '0.25rem'
                    }}>{bookingData.filter(b => b.status === 'Confirmed').length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Confirmed Bookings</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⏳</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#f59e0b',
                        marginBottom: '0.25rem'
                    }}>{bookingData.filter(b => b.status === 'Pending Payment').length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Pending Payment</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💰</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#3b82f6',
                        marginBottom: '0.25rem'
                    }}>{formatCurrency(bookingData.reduce((sum, booking) => sum + booking.amount, 0))}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Total Revenue</div>
                </div>
            </div>
        </div>
    );
};

export default Bookings;