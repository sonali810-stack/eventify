import React from 'react';

const Offers = ({
    offers,
    setShowCreateOfferModal,
    handleEditOffer,
    handleDeactivateOffer
}) => {
    return (
        <div className="fade-in-up">
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
            }}>
                <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0'
                }}>🎯 Offers & Promotions</h2>
                <button
                    className="hover-lift"
                    onClick={() => setShowCreateOfferModal(true)}
                    style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '0.925rem',
                        fontFamily: 'inherit'
                    }}
                >
                    + New Offer
                </button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '2rem'
            }}>
                {offers.map((offer) => (
                    <div key={offer.id} className="hover-lift card-gradient" style={{
                        background: 'white',
                        borderRadius: '16px',
                        padding: '2rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #f1f5f9'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1rem'
                        }}>
                            <h3 style={{
                                fontSize: '1.25rem',
                                fontWeight: '700',
                                color: '#1f2937',
                                margin: '0'
                            }}>{offer.title}</h3>
                            <span style={{
                                background: '#10b98120',
                                color: '#10b981',
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.825rem',
                                fontWeight: '600'
                            }}>{offer.status}</span>
                        </div>

                        <div style={{
                            fontSize: '2rem',
                            fontWeight: '800',
                            color: '#f59e0b',
                            marginBottom: '1rem'
                        }}>{offer.discount} OFF</div>

                        <p style={{
                            color: '#6b7280',
                            fontSize: '0.925rem',
                            marginBottom: '1rem'
                        }}>{offer.description}</p>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '1rem',
                            marginBottom: '1.5rem',
                            fontSize: '0.875rem'
                        }}>
                            <div>
                                <div style={{ color: '#6b7280' }}>Valid From</div>
                                <div style={{ color: '#1f2937', fontWeight: '600' }}>{new Date(offer.validFrom).toLocaleDateString('en-IN')}</div>
                            </div>
                            <div>
                                <div style={{ color: '#6b7280' }}>Valid Till</div>
                                <div style={{ color: '#1f2937', fontWeight: '600' }}>{new Date(offer.validTill).toLocaleDateString('en-IN')}</div>
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            gap: '1rem'
                        }}>
                            <button
                                onClick={() => handleEditOffer(offer)}
                                className="hover-lift"
                                style={{
                                    flex: 1,
                                    background: 'transparent',
                                    border: '2px solid #e5e7eb',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: '500',
                                    color: '#6b7280'
                                }}
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDeactivateOffer(offer.id)}
                                className="hover-lift"
                                style={{
                                    flex: 1,
                                    background: offer.status === 'Inactive'
                                        ? 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)'
                                        : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                    border: 'none',
                                    color: 'white',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    cursor: offer.status === 'Inactive' ? 'not-allowed' : 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: '600',
                                    opacity: offer.status === 'Inactive' ? 0.6 : 1
                                }}
                                disabled={offer.status === 'Inactive'}
                            >
                                {offer.status === 'Inactive' ? 'Inactive' : 'Deactivate'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Offers;
