import React, { useState, useEffect } from 'react';

const DashboardHeader = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDate(new Date());
        }, 60000); // Update every minute

        return () => clearInterval(timer);
    }, []);

    return (
        <header style={{
            padding: '2rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
        }}>
            <div className="slide-in-right" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div>
                    <h1 style={{
                        fontSize: '2.5rem',
                        fontWeight: '800',
                        margin: '0 0 0.5rem 0',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        letterSpacing: '0.025em'
                    }}>Manager Dashboard</h1>
                    <p style={{
                        color: '#6b7280',
                        fontSize: '1.125rem',
                        margin: '0',
                        fontWeight: '500'
                    }}>
                        Welcome back, {localStorage.getItem('managerUsername') || 'Manager'}!
                        Today is {currentDate.toLocaleDateString('en-IN', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </p>
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem'
                }}>
                    <div style={{
                        padding: '0.75rem 1.5rem',
                        background: 'rgba(102, 126, 234, 0.1)',
                        color: '#667eea',
                        borderRadius: '50px',
                        fontWeight: '600',
                        fontSize: '0.925rem',
                        border: '1px solid rgba(102, 126, 234, 0.2)'
                    }}>
                        🕒 {currentDate.toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </div>

                    <div className="hover-lift" style={{
                        display: 'flex',
                        alignItems: 'center',
                        background: 'white',
                        padding: '0.75rem 1rem',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb',
                        minWidth: '250px',
                        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                    }}>
                        <span style={{ color: '#9ca3af', marginRight: '0.75rem', fontSize: '1.125rem' }}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search bookings, events..."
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
            </div>
        </header>
    );
};

export default DashboardHeader;