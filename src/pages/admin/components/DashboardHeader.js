import React, { useState, useEffect } from 'react';

const DashboardHeader = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const username = localStorage.getItem('adminUsername') || 'Admin';

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDate(new Date());
        }, 60000);

        return () => clearInterval(timer);
    }, []);

    return (
        <header className="slide-in-right" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            padding: '1.5rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
        }}>
            <div>
                <h1 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    margin: '0',
                    color: '#1f2937',
                    letterSpacing: '0.025em'
                }}>
                    Welcome back, {username}! 👋
                </h1>
                <p style={{
                    fontSize: '1rem',
                    color: '#6b7280',
                    margin: '0.25rem 0 0 0',
                    fontWeight: '500'
                }}>
                    {currentDate.toLocaleDateString('en-IN', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })} • {currentDate.toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit'
                    })}
                </p>
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
            }}>
                {/* Search Bar */}
                <div className="shimmer-effect hover-glow" style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: '#f9fafb',
                    borderRadius: '12px',
                    padding: '0.75rem 1rem',
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s ease',
                    minWidth: '280px'
                }}>
                    <span style={{ color: '#9ca3af', marginRight: '0.75rem', fontSize: '1.125rem' }}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search users, venues..."
                        style={{
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            color: '#1f2937',
                            fontSize: '0.925rem',
                            width: '100%',
                            fontWeight: '500',
                            fontFamily: 'inherit'
                        }}
                    />
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;