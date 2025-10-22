import React from 'react';

const LoadingScreen = () => {
    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: '"Inter", sans-serif',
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
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0' }}>
                    Loading Agency Dashboard...
                </h2>
            </div>
        </div>
    );
};

export default LoadingScreen;