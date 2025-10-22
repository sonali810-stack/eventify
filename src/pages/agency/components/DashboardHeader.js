import React, { useState, useEffect } from 'react';

const DashboardHeader = ({ agencyData, eventRequests }) => {
    const [currentDate, setCurrentDate] = useState(new Date());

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
                    color: '#1f2937'
                }}>
                    Welcome, {agencyData?.fullName || 'Agency User'}! 👋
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

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: '#f9fafb',
                    borderRadius: '12px',
                    padding: '0.75rem 1rem',
                    border: '2px solid #e5e7eb',
                    minWidth: '280px'
                }}>
                    <span style={{ color: '#9ca3af', marginRight: '0.75rem' }}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search properties, events..."
                        style={{
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            color: '#1f2937',
                            fontSize: '0.925rem',
                            width: '100%',
                            fontFamily: 'inherit'
                        }}
                    />
                </div>

                <div className="hover-lift" style={{
                    position: 'relative',
                    background: '#f9fafb',
                    borderRadius: '50%',
                    width: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s ease'
                }}>
                    <span>🔔</span>
                    <div style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        width: '12px',
                        height: '12px',
                        background: '#ef4444',
                        borderRadius: '50%',
                        fontSize: '0.625rem',
                        color: 'white',
                        fontWeight: '700'
                    }}>{eventRequests.filter(r => r.status === 'Pending').length}</div>
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;