import React from 'react';
import Modal from '../../../components/common/Modal';
import { eventTypes } from '../utils/dashboardHelpers';

const EditEventModal = ({
    isOpen,
    onClose,
    eventData,
    setEventData,
    handleSubmit,
    properties
}) => {
    const handleClose = () => {
        setEventData({
            title: '', date: '', time: '', venue: '', expectedGuests: '',
            eventType: '', description: '', ticketPrice: '', organizer: 'Owner'
        });
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="✏️ Edit Event" size="lg">
            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Event Title *
                        </label>
                        <input
                            type="text"
                            value={eventData.title}
                            onChange={(e) => setEventData(prev => ({ ...prev, title: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="New Year Celebration"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Event Type *
                        </label>
                        <select
                            value={eventData.eventType}
                            onChange={(e) => setEventData(prev => ({ ...prev, eventType: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                        >
                            <option value="">Select Type</option>
                            {eventTypes.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Date *
                        </label>
                        <input
                            type="date"
                            value={eventData.date}
                            onChange={(e) => setEventData(prev => ({ ...prev, date: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Time *
                        </label>
                        <input
                            type="time"
                            value={eventData.time}
                            onChange={(e) => setEventData(prev => ({ ...prev, time: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Expected Guests *
                        </label>
                        <input
                            type="number"
                            value={eventData.expectedGuests}
                            onChange={(e) => setEventData(prev => ({ ...prev, expectedGuests: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="100"
                        />
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Venue *
                        </label>
                        <select
                            value={eventData.venue}
                            onChange={(e) => setEventData(prev => ({ ...prev, venue: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                        >
                            <option value="">Select Venue</option>
                            {properties.map((property) => (
                                <option key={property.id} value={property.name}>
                                    {property.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                            Ticket Price (₹) *
                        </label>
                        <input
                            type="number"
                            value={eventData.ticketPrice}
                            onChange={(e) => setEventData(prev => ({ ...prev, ticketPrice: e.target.value }))}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                            placeholder="500"
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                        Event Description *
                    </label>
                    <textarea
                        value={eventData.description}
                        onChange={(e) => setEventData(prev => ({ ...prev, description: e.target.value }))}
                        required
                        rows={4}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontFamily: 'inherit',
                            resize: 'vertical'
                        }}
                        placeholder="Describe your event..."
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button
                        type="button"
                        onClick={handleClose}
                        style={{
                            background: 'transparent',
                            border: '2px solid #e5e7eb',
                            color: '#6b7280',
                            padding: '0.875rem 2rem',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontFamily: 'inherit'
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="hover-lift"
                        style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            border: 'none',
                            color: 'white',
                            padding: '0.875rem 2rem',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontFamily: 'inherit'
                        }}
                    >
                        Update Event
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default EditEventModal;
