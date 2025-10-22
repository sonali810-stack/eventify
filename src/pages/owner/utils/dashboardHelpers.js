// Helper function for status colors
export const getStatusColor = (status) => {
    switch (status) {
        case 'pending': return '#f59e0b';
        case 'approved': return '#10b981';
        case 'rejected': return '#ef4444';
        default: return '#6b7280';
    }
};

// Navigation menu items configuration
export const navigationMenuItems = (ownerStats, offers, events) => [
    { id: 'overview', icon: '📊', name: 'Overview', badge: null },
    { id: 'properties', icon: '🏢', name: 'My Properties', badge: ownerStats.totalProperties },
    { id: 'managers', icon: '👥', name: 'Managers', badge: ownerStats.activeManagers },
    { id: 'booking-requests', icon: '📋', name: 'Booking Requests', badge: ownerStats.pendingBookingRequests },
    { id: 'offers', icon: '🎯', name: 'Offers', badge: offers.length },
    { id: 'events', icon: '🎉', name: 'Events', badge: events.length },
    { id: 'profile', icon: '👤', name: 'Profile & Security', badge: null }
];

// Amenities configuration
export const availableAmenities = [
    'AC', 'WiFi', 'Parking', 'Catering', 'Sound System',
    'Projector', 'Stage', 'Green Room', 'Power Backup', 'Security'
];

// Property types configuration
export const propertyTypes = [
    'Banquet Hall',
    'Outdoor',
    'Conference Room',
    'Auditorium',
    'Rooftop',
    'Garden',
    'Farmhouse',
    'Resort'
];

// Event types configuration
export const eventTypes = [
    'Wedding',
    'Corporate',
    'Birthday',
    'Festival',
    'Conference',
    'Party'
];
