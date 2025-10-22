// Agency Dashboard Helper Functions
export const checkAuthentication = () => {
    const agencyAuth = localStorage.getItem('agencyAuthenticated');
    const storedAgencyData = localStorage.getItem('agencyData');
    const loginTime = localStorage.getItem('agencyLoginTime');

    if (agencyAuth === 'true' && storedAgencyData && loginTime) {
        const loginDate = new Date(loginTime);
        const now = new Date();
        const hoursDiff = (now - loginDate) / (1000 * 60 * 60);

        if (hoursDiff < 24) {
            return {
                isAuthenticated: true,
                agencyData: JSON.parse(storedAgencyData)
            };
        } else {
            localStorage.removeItem('agencyAuthenticated');
            localStorage.removeItem('agencyData');
            localStorage.removeItem('agencyLoginTime');
            return { isAuthenticated: false, agencyData: null };
        }
    }

    return { isAuthenticated: false, agencyData: null };
};

export const handleLogout = (navigate) => {
    localStorage.removeItem('agencyAuthenticated');
    localStorage.removeItem('agencyData');
    localStorage.removeItem('agencyLoginTime');
    navigate('/');
};

export const getDummyProperties = () => [
    {
        id: 1,
        name: 'Grand Palace Banquet Hall',
        location: 'Connaught Place, New Delhi',
        capacity: 500,
        commission: '15%',
        rating: 4.8,
        image: '🏰',
        pricePerDay: '₹50,000',
        amenities: ['AC', 'Parking', 'Catering', 'DJ Setup']
    },
    {
        id: 2,
        name: 'Royal Garden Resort',
        location: 'MG Road, Bangalore',
        capacity: 300,
        commission: '12%',
        rating: 4.6,
        image: '🌳',
        pricePerDay: '₹35,000',
        amenities: ['Garden', 'Pool', 'AC', 'Parking']
    },
    {
        id: 3,
        name: 'Skyline Convention Center',
        location: 'Bandra West, Mumbai',
        capacity: 800,
        commission: '18%',
        rating: 4.9,
        image: '🏢',
        pricePerDay: '₹80,000',
        amenities: ['AC', 'Projector', 'WiFi', 'Valet']
    },
    {
        id: 4,
        name: 'Lakeside Villa',
        location: 'Koramangala, Bangalore',
        capacity: 200,
        commission: '10%',
        rating: 4.5,
        image: '🏡',
        pricePerDay: '₹25,000',
        amenities: ['Lake View', 'Parking', 'Catering']
    }
];

export const getInitialEventRequests = () => [
    {
        id: 1,
        clientName: 'Rajesh Kumar',
        eventType: 'Wedding',
        date: '2025-11-15',
        venue: 'Grand Palace Banquet Hall',
        guests: 450,
        status: 'Pending',
        amount: '₹50,000'
    },
    {
        id: 2,
        clientName: 'Priya Sharma',
        eventType: 'Corporate Event',
        date: '2025-10-25',
        venue: 'Skyline Convention Center',
        guests: 600,
        status: 'Approved',
        amount: '₹80,000'
    },
    {
        id: 3,
        clientName: 'Amit Patel',
        eventType: 'Birthday Party',
        date: '2025-10-30',
        venue: 'Lakeside Villa',
        guests: 150,
        status: 'Pending',
        amount: '₹25,000'
    }
];

export const getMenuItems = (dummyProperties, eventRequests) => [
    { id: 'browse-properties', icon: '🏢', name: 'Browse Properties', badge: dummyProperties.length, desc: 'Available venues' },
    { id: 'my-properties', icon: '📋', name: 'My Properties', badge: 2, desc: 'Selected venues' },
    { id: 'event-requests', icon: '📅', name: 'Event Requests', badge: eventRequests.length, desc: 'Manage bookings' },
    { id: 'earnings', icon: '💰', name: 'Earnings', badge: null, desc: 'Commission tracking' },
    { id: 'profile', icon: '👤', name: 'Profile', badge: null, desc: 'Agency details' }
];

export const getEarningsStats = () => [
    { title: 'Total Earnings', value: '₹45,000', color: '#10b981', icon: '💰' },
    { title: 'This Month', value: '₹15,000', color: '#667eea', icon: '📅' },
    { title: 'Completed Events', value: '8', color: '#f59e0b', icon: '✅' },
    { title: 'Avg Commission', value: '13.5%', color: '#8b5cf6', icon: '📊' }
];

export const getRecentTransactions = () => [
    { event: 'Wedding - Grand Palace', date: '2025-10-15', amount: '₹7,500', status: 'Received' },
    { event: 'Corporate Event - Skyline', date: '2025-10-10', amount: '₹14,400', status: 'Received' },
    { event: 'Birthday - Lakeside Villa', date: '2025-10-05', amount: '₹2,500', status: 'Pending' }
];

export const getProfileStats = () => [
    { label: 'Total Events', value: '8', icon: '🎉' },
    { label: 'Active Properties', value: '2', icon: '🏢' },
    { label: 'Total Earnings', value: '₹45,000', icon: '💰' },
    { label: 'Rating', value: '4.8', icon: '⭐' }
];