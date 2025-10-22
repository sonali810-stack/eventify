import React from 'react';

const Events = ({
    events,
    setShowCreateEventModal,
    handleEditEvent,
    handleViewEventDetails
}) => {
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
                }}>🎉 Events & Activities</h2>
                <button
                    className="hover-lift"
                    onClick={() => setShowCreateEventModal(true)}
                    style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '0.925rem',
                        fontFamily: 'inherit'
                    }}
                >
                    + Create Event
                </button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem'
            }}>
                {events.map((event) => (
                    <div key={event.id} className="hover-lift card-gradient" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '2rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #f1f5f9'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1rem'
                        }}>
                            <h3 style={{
                                fontSize: '1.25rem',
                                fontWeight: '700',
                                color: '#1f2937',
                                margin: '0'
                            }}>{event.title}</h3>
                            <span style={{
                                background: '#f59e0b20',
                                color: '#f59e0b',
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.825rem',
                                fontWeight: '600'
                            }}>{event.status}</span>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '1rem',
                            marginBottom: '1rem',
                            fontSize: '0.925rem',
                            color: '#6b7280'
                        }}>
                            <div><strong style={{ color: '#1f2937' }}>📅 {new Date(event.date).toLocaleDateString('en-IN')}</strong></div>
                            <div><strong style={{ color: '#1f2937' }}>🕐 {event.time}</strong></div>
                            <div><strong style={{ color: '#1f2937' }}>📍 {event.venue}</strong></div>
                            <div><strong style={{ color: '#1f2937' }}>👥 {event.expectedGuests} guests</strong></div>
                        </div>

                        <p style={{
                            color: '#6b7280',
                            fontSize: '0.925rem',
                            marginBottom: '1.5rem'
                        }}>{event.description}</p>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '1.5rem',
                            padding: '1rem',
                            background: '#f8fafc',
                            borderRadius: '8px'
                        }}>
                            <div>
                                <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Event Type</div>
                                <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>{event.eventType}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.825rem', color: '#6b7280' }}>Ticket Price</div>
                                <div style={{ fontSize: '1rem', fontWeight: '600', color: '#10b981' }}>₹{event.ticketPrice}</div>
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            gap: '1rem'
                        }}>
                            <button
                                onClick={() => handleEditEvent(event)}
                                className="hover-lift"
                                style={{
                                    flex: 1,
                                    background: 'transparent',
                                    border: '2px solid #e5e7eb',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: '500',
                                    color: '#6b7280'
                                }}
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleViewEventDetails(event)}
                                className="hover-lift"
                                style={{
                                    flex: 1,
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    border: 'none',
                                    color: 'white',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: '600'
                                }}
                            >
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Events;
