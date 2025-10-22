import React from 'react';
import { formatCurrency, getStatusColor } from '../utils/dashboardHelpers';

const Events = ({ eventsData, onViewDetails, onEditEvent }) => {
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
                }}>🎉 Event Management</h2>
            </div>

            {/* Events Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {eventsData.map((event) => (
                    <div key={event.id} className="manager-card hover-lift">
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1rem'
                        }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    margin: '0 0 0.5rem 0'
                                }}>{event.title}</h3>
                                <p style={{
                                    color: '#6b7280',
                                    fontSize: '0.925rem',
                                    margin: '0',
                                    lineHeight: '1.5'
                                }}>{event.description}</p>
                            </div>
                            <span className="status-badge" style={{
                                background: `${getStatusColor(event.status)}20`,
                                color: getStatusColor(event.status),
                                marginLeft: '1rem'
                            }}>{event.status}</span>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '1rem',
                            marginBottom: '1.5rem'
                        }}>
                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Date & Time</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    fontSize: '0.925rem'
                                }}>{event.date}</div>
                                <div style={{
                                    color: '#6b7280',
                                    fontSize: '0.85rem'
                                }}>{event.time}</div>
                            </div>

                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Venue</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    fontSize: '0.925rem'
                                }}>{event.venue}</div>
                            </div>

                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Attendees</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    fontSize: '0.925rem'
                                }}>{event.attendees} people</div>
                            </div>

                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Ticket Price</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#10b981',
                                    fontSize: '0.925rem'
                                }}>{formatCurrency(event.ticketPrice)}</div>
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            paddingTop: '1rem',
                            borderTop: '1px solid #f1f5f9'
                        }}>
                            <div>
                                <span style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280'
                                }}>Category: </span>
                                <span style={{
                                    fontSize: '0.8rem',
                                    fontWeight: '600',
                                    color: '#1f2937'
                                }}>{event.category}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    onClick={() => onViewDetails(event)}
                                    className="action-button"
                                    style={{
                                        padding: '0.5rem 1rem',
                                        fontSize: '0.8rem'
                                    }}
                                >
                                    View
                                </button>
                                <button
                                    onClick={() => onEditEvent(event)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        fontSize: '0.8rem',
                                        background: 'rgba(245, 158, 11, 0.1)',
                                        color: '#f59e0b',
                                        border: '1px solid rgba(245, 158, 11, 0.2)',
                                        borderRadius: '6px',
                                        cursor: 'pointer',
                                        fontWeight: '600'
                                    }}
                                >
                                    Edit
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Event Statistics */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem'
            }}>
                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📅</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#3b82f6',
                        marginBottom: '0.25rem'
                    }}>{eventsData.length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Total Events</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#10b981',
                        marginBottom: '0.25rem'
                    }}>{eventsData.filter(e => e.status === 'Published').length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Published</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📝</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#f59e0b',
                        marginBottom: '0.25rem'
                    }}>{eventsData.filter(e => e.status === 'Draft').length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>In Draft</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👥</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#8b5cf6',
                        marginBottom: '0.25rem'
                    }}>{eventsData.reduce((sum, event) => sum + event.attendees, 0)}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Total Attendees</div>
                </div>
            </div>
        </div>
    );
};

export default Events;