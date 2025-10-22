// src/pages/manager/utils/dashboardHelpers.js
import { useNavigate } from 'react-router-dom';

// Authentication helpers
export const checkAuthentication = () => {
    const managerAuth = localStorage.getItem('managerAuthenticated');
    const managerUsername = localStorage.getItem('managerUsername');
    const loginTime = localStorage.getItem('managerLoginTime');

    if (managerAuth === 'true' && managerUsername && loginTime) {
        const loginDate = new Date(loginTime);
        const now = new Date();
        const hoursDiff = (now - loginDate) / (1000 * 60 * 60);

        if (hoursDiff < 24) {
            return { isAuthenticated: true };
        } else {
            localStorage.removeItem('managerAuthenticated');
            localStorage.removeItem('managerUsername');
            localStorage.removeItem('managerLoginTime');
            return { isAuthenticated: false };
        }
    }
    return { isAuthenticated: false };
};

export const handleLogout = (navigate) => {
    localStorage.removeItem('managerAuthenticated');
    localStorage.removeItem('managerUsername');
    localStorage.removeItem('managerLoginTime');
    navigate('/');
};

// Manager specific stats
export const getManagerStats = () => ({
    totalProperties: 3,
    activeBookings: 12,
    todaysBookings: 4,
    monthlyBookings: 28,
    pendingEventNotifications: 2,
    totalRevenue: 145000,
    avgOccupancy: 78
});

// Analytics data
export const getAnalyticsData = () => ({
    propertyPerformance: [
        { name: 'Grand Ballroom', bookings: 15, revenue: 85000, occupancy: 85 },
        { name: 'Rooftop Garden', bookings: 8, revenue: 40000, occupancy: 70 },
        { name: 'Conference Hall', bookings: 5, revenue: 20000, occupancy: 65 }
    ],
    monthlyBookings: [
        { month: 'Jan', bookings: 12, revenue: 65000 },
        { month: 'Feb', bookings: 18, revenue: 95000 },
        { month: 'Mar', bookings: 22, revenue: 125000 },
        { month: 'Apr', bookings: 28, revenue: 145000 }
    ],
    customerSatisfaction: {
        rating: 4.6,
        totalReviews: 89,
        breakdown: {
            5: 45, 4: 28, 3: 12, 2: 3, 1: 1
        }
    }
});

// Booking data
export const getBookingData = () => [
    {
        id: 'BK001',
        eventName: 'Annual Corporate Meeting',
        venue: 'Grand Ballroom',
        customer: 'TechCorp Solutions',
        date: '2024-11-15',
        time: '10:00 AM - 6:00 PM',
        status: 'Confirmed',
        amount: 75000,
        guests: 120,
        contact: '+91-9876543210',
        requirements: ['AV Equipment', 'Catering', 'Decoration']
    },
    {
        id: 'BK002',
        eventName: 'Wedding Reception',
        venue: 'Rooftop Garden',
        customer: 'Sharma Family',
        date: '2024-11-20',
        time: '6:00 PM - 12:00 AM',
        status: 'Pending Payment',
        amount: 125000,
        guests: 200,
        contact: '+91-9876543211',
        requirements: ['Decoration', 'Catering', 'Photography']
    },
    {
        id: 'BK003',
        eventName: 'Product Launch',
        venue: 'Conference Hall',
        customer: 'StartUp Inc.',
        date: '2024-11-25',
        time: '2:00 PM - 8:00 PM',
        status: 'Confirmed',
        amount: 45000,
        guests: 80,
        contact: '+91-9876543212',
        requirements: ['AV Equipment', 'Catering']
    }
];

// Events data
export const getEventsData = () => [
    {
        id: 'EV001',
        title: 'Tech Conference 2024',
        date: '2024-12-05',
        time: '9:00 AM - 5:00 PM',
        venue: 'Conference Hall',
        description: 'Annual technology conference featuring latest innovations',
        attendees: 150,
        ticketPrice: 2500,
        status: 'Published',
        category: 'Technology',
        organizer: 'Tech Events India'
    },
    {
        id: 'EV002',
        title: 'New Year Gala',
        date: '2024-12-31',
        time: '8:00 PM - 2:00 AM',
        venue: 'Grand Ballroom',
        description: 'Celebrate New Year with music, dance and entertainment',
        attendees: 300,
        ticketPrice: 5000,
        status: 'Published',
        category: 'Entertainment',
        organizer: 'Eventify Productions'
    },
    {
        id: 'EV003',
        title: 'Startup Networking',
        date: '2024-11-30',
        time: '6:00 PM - 9:00 PM',
        venue: 'Rooftop Garden',
        description: 'Network with entrepreneurs and investors',
        attendees: 75,
        ticketPrice: 1500,
        status: 'Draft',
        category: 'Business',
        organizer: 'Startup Hub'
    }
];

// Offers data
export const getOffersData = () => [
    {
        id: 'OF001',
        title: '20% Off Wedding Packages',
        description: 'Special discount on all wedding venue bookings',
        discount: 20,
        validFrom: '2024-11-01',
        validTo: '2024-12-31',
        status: 'Active',
        venues: ['Grand Ballroom', 'Rooftop Garden'],
        terms: 'Valid for bookings above ₹100,000'
    },
    {
        id: 'OF002',
        title: 'Corporate Event Special',
        description: 'Flat ₹10,000 discount on corporate bookings',
        discount: 10000,
        validFrom: '2024-11-15',
        validTo: '2024-11-30',
        status: 'Active',
        venues: ['Conference Hall'],
        terms: 'Valid for minimum 50 guests'
    },
    {
        id: 'OF003',
        title: 'Weekend Premium',
        description: 'Early bird discount for weekend events',
        discount: 15,
        validFrom: '2024-12-01',
        validTo: '2024-12-15',
        status: 'Scheduled',
        venues: ['All Venues'],
        terms: 'Book 30 days in advance'
    }
];

// Venues data
export const getVenuesData = () => [
    {
        id: 'VN001',
        name: 'Grand Ballroom',
        capacity: 300,
        pricePerDay: 75000,
        type: 'Indoor',
        amenities: ['AC', 'Sound System', 'Stage', 'Parking', 'Catering Kitchen'],
        status: 'Available',
        location: 'Ground Floor, Main Building',
        description: 'Elegant ballroom perfect for weddings and large events',
        images: 3,
        bookings: 15,
        rating: 4.8
    },
    {
        id: 'VN002',
        name: 'Rooftop Garden',
        capacity: 200,
        pricePerDay: 60000,
        type: 'Outdoor',
        amenities: ['Garden View', 'Open Sky', 'Decorative Lighting', 'Parking'],
        status: 'Available',
        location: 'Rooftop, Main Building',
        description: 'Beautiful outdoor venue with garden ambiance',
        images: 5,
        bookings: 8,
        rating: 4.6
    },
    {
        id: 'VN003',
        name: 'Conference Hall',
        capacity: 100,
        pricePerDay: 35000,
        type: 'Indoor',
        amenities: ['Projector', 'WiFi', 'AC', 'Whiteboard', 'Coffee Station'],
        status: 'Available',
        location: 'First Floor, Main Building',
        description: 'Professional space for corporate meetings and conferences',
        images: 2,
        bookings: 5,
        rating: 4.5
    }
];

// Settings data
export const getSettingsData = () => ({
    profile: {
        name: 'Rajesh Gupta',
        email: 'manager@eventify.com',
        phone: '+91-9876543200',
        role: 'Event Manager',
        experience: '5 years',
        specialization: 'Corporate Events'
    },
    preferences: {
        notifications: {
            email: true,
            sms: false,
            push: true
        },
        dashboard: {
            defaultView: 'overview',
            autoRefresh: true,
            compactMode: false
        }
    },
    company: {
        name: 'Eventify Venues',
        address: '123 Business District, Mumbai',
        phone: '+91-22-12345678',
        website: 'www.eventify.com'
    }
});

// Utility functions
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

export const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
};

export const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
        case 'confirmed': case 'active': case 'published': case 'available': return '#10B981';
        case 'pending': case 'pending payment': case 'scheduled': case 'draft': return '#F59E0B';
        case 'processing': return '#3B82F6';
        case 'cancelled': case 'rejected': case 'inactive': case 'unavailable': return '#EF4444';
        default: return '#6B7280';
    }
};

export const getMenuItems = () => [
    { id: 'overview', label: 'Dashboard Overview', icon: '📊' },
    { id: 'bookings', label: 'Booking Management', icon: '📅' },
    { id: 'events', label: 'Event Management', icon: '🎉' },
    { id: 'venues', label: 'Venue Management', icon: '🏢' },
    { id: 'offers', label: 'Offers & Discounts', icon: '🎁' },
    { id: 'settings', label: 'Settings & Profile', icon: '⚙️' }
];