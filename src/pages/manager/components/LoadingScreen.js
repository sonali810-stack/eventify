import React from 'react';

const LoadingScreen = () => {
    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            color: 'white'
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2rem'
            }}>
                <div style={{
                    width: '60px',
                    height: '60px',
                    border: '4px solid rgba(255, 255, 255, 0.3)',
                    borderTop: '4px solid #ffffff',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }} />
                <div style={{ textAlign: 'center' }}>
                    <h2 style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        margin: '0 0 0.5rem 0',
                        letterSpacing: '0.025em'
                    }}>Loading Manager Dashboard</h2>
                    <p style={{
                        fontSize: '1rem',
                        opacity: '0.8',
                        margin: '0',
                        fontWeight: '400'
                    }}>Please wait while we prepare your data...</p>
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;