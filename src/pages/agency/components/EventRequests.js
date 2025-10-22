import React from 'react';

const EventRequests = ({ eventRequests, onApproveRequest, onRejectRequest }) => {
    return (
        <div className="fade-in-up">
            <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem' }}>
                📅 Event Requests
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {eventRequests.map((request) => (
                    <div key={request.id} className="hover-lift" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #f1f5f9',
                        transition: 'all 0.3s ease'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                                    {request.eventType} - {request.clientName}
                                </h3>
                                <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>
                                    📍 {request.venue}
                                </p>

                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                                    gap: '1rem'
                                }}>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Date</div>
                                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>
                                            {new Date(request.date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })}
                                        </div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Guests</div>
                                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>
                                            {request.guests} people
                                        </div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Amount</div>
                                        <div style={{ fontSize: '1rem', fontWeight: '600', color: '#10b981' }}>
                                            {request.amount}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-end' }}>
                                <span style={{
                                    background: request.status === 'Approved' ? '#dcfce7' : '#fef3c7',
                                    color: request.status === 'Approved' ? '#15803d' : '#92400e',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '8px',
                                    fontSize: '0.85rem',
                                    fontWeight: '600'
                                }}>
                                    {request.status}
                                </span>

                                {request.status === 'Pending' && (
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button
                                            onClick={() => onApproveRequest(request.id)}
                                            style={{
                                                background: '#10b981',
                                                color: 'white',
                                                border: 'none',
                                                padding: '0.5rem 1rem',
                                                borderRadius: '6px',
                                                fontSize: '0.85rem',
                                                fontWeight: '600',
                                                cursor: 'pointer',
                                                fontFamily: 'inherit'
                                            }}
                                        >Approve</button>
                                        <button
                                            onClick={() => onRejectRequest(request.id)}
                                            style={{
                                                background: '#ef4444',
                                                color: 'white',
                                                border: 'none',
                                                padding: '0.5rem 1rem',
                                                borderRadius: '6px',
                                                fontSize: '0.85rem',
                                                fontWeight: '600',
                                                cursor: 'pointer',
                                                fontFamily: 'inherit'
                                            }}
                                        >Reject</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EventRequests;