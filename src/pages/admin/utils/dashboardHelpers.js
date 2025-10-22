// Admin Dashboard Helper Functions
export const checkAuthentication = () => {
    const adminAuth = localStorage.getItem('adminAuthenticated');
    const adminUsername = localStorage.getItem('adminUsername');
    const loginTime = localStorage.getItem('adminLoginTime');

    if (adminAuth === 'true' && adminUsername && loginTime) {
        const loginDate = new Date(loginTime);
        const now = new Date();
        const hoursDiff = (now - loginDate) / (1000 * 60 * 60);

        if (hoursDiff < 24) {
            return { isAuthenticated: true, username: adminUsername };
        } else {
            localStorage.removeItem('adminAuthenticated');
            localStorage.removeItem('adminUsername');
            localStorage.removeItem('adminLoginTime');
            return { isAuthenticated: false, username: null };
        }
    }

    return { isAuthenticated: false, username: null };
};

export const handleLogout = (navigate) => {
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminUsername');
    localStorage.removeItem('adminLoginTime');
    navigate('/');
};

export const getStats = () => ({
    totalUsers: 2847,
    totalVenues: 156,
    newJoinedUsers: 234
});

export const getUserData = () => [
    { id: 1, name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', role: 'Customer', phone: '+91-9876543210', status: 'Active', joined: '2024-01-15', lastActive: '2024-10-16', bookings: 3, totalSpent: 125000 },
    { id: 2, name: 'Priya Patel', email: 'priya.patel@yahoo.com', role: 'Venue Owner', phone: '+91-9876543211', status: 'Active', joined: '2024-02-20', lastActive: '2024-10-15', bookings: 0, totalSpent: 0 },
    { id: 3, name: 'Amit Kumar', email: 'amit.kumar@outlook.com', role: 'Event Manager', phone: '+91-9876543212', status: 'Active', joined: '2024-03-10', lastActive: '2024-10-16', bookings: 8, totalSpent: 340000 }
];

export const getVenueData = () => [
    { id: 1, name: 'Grand Ballroom', owner: 'Rajesh Hotels Pvt Ltd', location: 'Mumbai, Maharashtra', capacity: 500, status: 'Active', type: 'Banquet Hall', amenities: ['AC', 'Parking', 'Catering'], pricePerDay: 50000 },
    { id: 2, name: 'Rooftop Garden', owner: 'Priya Patel', location: 'Delhi, NCR', capacity: 200, status: 'Active', type: 'Outdoor', amenities: ['Garden View', 'Parking'], pricePerDay: 40000 },
    { id: 3, name: 'Conference Hall', owner: 'Business Center Ltd', location: 'Bangalore, Karnataka', capacity: 100, status: 'Active', type: 'Conference', amenities: ['Projector', 'WiFi', 'AC'], pricePerDay: 20000 }
];

export const getMenuItems = (userData, venueData) => [
    { id: 'overview', icon: '📊', name: 'Dashboard', badge: null },
    { id: 'users', icon: '👥', name: 'Users', badge: userData.length },
    { id: 'venues', icon: '🏢', name: 'Venues', badge: venueData.length },
    { id: 'settings', icon: '⚙️', name: 'Settings', badge: null }
];

export const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
        case 'completed': case 'confirmed': case 'active': case 'ongoing': case 'paid': return '#10B981';
        case 'pending': case 'under review': case 'upcoming': case 'partial': return '#F59E0B';
        case 'processing': return '#3B82F6';
        case 'rejected': case 'cancelled': case 'failed': case 'inactive': return '#EF4444';
        default: return '#6B7280';
    }
};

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

export const getOverviewStats = (stats) => [
    {
        title: 'Total Users',
        value: formatNumber(stats.totalUsers),
        change: '+12.5%',
        changeType: 'positive',
        icon: '👥',
        color: '#667eea',
        bgColor: 'rgba(102, 126, 234, 0.1)',
        subtitle: `${formatNumber(1847)} active today`
    },
    {
        title: 'New Registrations',
        value: formatNumber(stats.newJoinedUsers),
        change: '+8.2%',
        changeType: 'positive',
        icon: '✨',
        color: '#10b981',
        bgColor: 'rgba(16, 185, 129, 0.1)',
        subtitle: 'This month'
    },
    {
        title: 'Total Venues',
        value: formatNumber(stats.totalVenues),
        change: '+5.3%',
        changeType: 'positive',
        icon: '🏢',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.1)',
        subtitle: 'Properties listed'
    }
];

export const getSystemOverviewItems = () => [
    { icon: '👥', title: 'Active Users', value: '1,847', color: '#667eea' },
    { icon: '🏢', title: 'Listed Venues', value: '156', color: '#8b5cf6' },
    { icon: '🌐', title: 'System Status', value: 'Online', color: '#10b981' },
    { icon: '📊', title: 'Performance', value: '98.5%', color: '#f59e0b' }
];

export const getSystemInfo = () => [
    { label: 'Version', value: '2.1.0' },
    { label: 'Last Updated', value: 'October 17, 2025' },
    { label: 'Database Status', value: 'Connected', color: '#10b981' },
    { label: 'Server Status', value: 'Online', color: '#10b981' },
    { label: 'Storage Used', value: '2.4 GB / 10 GB' },
    { label: 'Active Sessions', value: '142' }
];