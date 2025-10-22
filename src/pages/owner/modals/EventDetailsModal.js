import React from 'react';
import Modal from '../../../components/common/Modal';

const EventDetailsModal = ({
    isOpen,
    onClose,
    event
}) => {
    if (!event) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="🎉 Event Details" size="md">
            <div>
                <h3 style={{
                    fontSize: '1.75rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '2rem'
                }}>{event.title}</h3>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    <div style={{
                        background: '#f8fafc',
                        padding: '1.5rem',
                        borderRadius: '12px'
                    }}>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                            📅 Date
                        </div>
                        <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937' }}>
                            {new Date(event.date).toLocaleDateString('en-IN')}
                        </div>
                    </div>
                    <div style={{
                        background: '#f8fafc',
                        padding: '1.5rem',
                        borderRadius: '12px'
                    }}>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                            🕐 Time
                        </div>
                        <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937' }}>
                            {event.time}
                        </div>
                    </div>
                </div>

                <div style={{
                    background: '#f8fafc',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    marginBottom: '2rem'
                }}>
                    <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                        Event Information
                    </h4>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        <div>
                            <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Venue: </span>
                            <span style={{ fontWeight: '600', color: '#1f2937' }}>{event.venue}</span>
                        </div>
                        <div>
                            <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Event Type: </span>
                            <span style={{ fontWeight: '600', color: '#1f2937' }}>{event.eventType}</span>
                        </div>
                        <div>
                            <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Expected Guests: </span>
                            <span style={{ fontWeight: '600', color: '#1f2937' }}>{event.expectedGuests}</span>
                        </div>
                        <div>
                            <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Ticket Price: </span>
                            <span style={{ fontWeight: '600', color: '#10b981' }}>₹{event.ticketPrice}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
                        Description
                    </h4>
                    <p style={{ color: '#6b7280', fontSize: '1rem', lineHeight: '1.6' }}>
                        {event.description}
                    </p>
                </div>
            </div>
        </Modal>
    );
};

export default EventDetailsModal;
