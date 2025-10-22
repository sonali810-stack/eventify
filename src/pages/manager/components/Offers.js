import React from 'react';
import { formatCurrency, getStatusColor } from '../utils/dashboardHelpers';

const Offers = ({ offersData, onEditOffer }) => {
    return (
        <div className="fade-in-up">
            <div style={{
                marginBottom: '2rem'
            }}>
                <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0'
                }}>🎁 Offers & Discounts</h2>
            </div>

            {/* Offers Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {offersData.map((offer) => (
                    <div key={offer.id} className="manager-card hover-lift">
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1rem'
                        }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    margin: '0 0 0.5rem 0'
                                }}>{offer.title}</h3>
                                <p style={{
                                    color: '#6b7280',
                                    fontSize: '0.925rem',
                                    margin: '0',
                                    lineHeight: '1.5'
                                }}>{offer.description}</p>
                            </div>
                            <span className="status-badge" style={{
                                background: `${getStatusColor(offer.status)}20`,
                                color: getStatusColor(offer.status),
                                marginLeft: '1rem'
                            }}>{offer.status}</span>
                        </div>

                        {/* Discount Badge */}
                        <div style={{
                            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                            color: 'white',
                            padding: '0.75rem',
                            borderRadius: '12px',
                            textAlign: 'center',
                            marginBottom: '1.5rem'
                        }}>
                            <div style={{
                                fontSize: '2rem',
                                fontWeight: '800',
                                marginBottom: '0.25rem'
                            }}>
                                {typeof offer.discount === 'number' && offer.discount > 100
                                    ? formatCurrency(offer.discount)
                                    : `${offer.discount}%`} OFF
                            </div>
                            <div style={{
                                fontSize: '0.875rem',
                                opacity: '0.9'
                            }}>Limited Time Offer</div>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '1rem',
                            marginBottom: '1.5rem'
                        }}>
                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Valid From</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    fontSize: '0.925rem'
                                }}>{new Date(offer.validFrom).toLocaleDateString()}</div>
                            </div>

                            <div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: '#6b7280',
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>Valid To</div>
                                <div style={{
                                    fontWeight: '600',
                                    color: '#1f2937',
                                    fontSize: '0.925rem'
                                }}>{new Date(offer.validTo).toLocaleDateString()}</div>
                            </div>
                        </div>

                        {/* Applicable Venues */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.5rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em'
                            }}>Applicable Venues</div>
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem'
                            }}>
                                {offer.venues.map((venue, index) => (
                                    <span key={index} style={{
                                        background: '#3b82f620',
                                        color: '#3b82f6',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '12px',
                                        fontSize: '0.75rem',
                                        fontWeight: '500'
                                    }}>
                                        {venue}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Terms */}
                        <div style={{
                            background: '#f8fafc',
                            padding: '1rem',
                            borderRadius: '8px',
                            marginBottom: '1rem'
                        }}>
                            <div style={{
                                fontSize: '0.8rem',
                                color: '#6b7280',
                                marginBottom: '0.25rem',
                                fontWeight: '600'
                            }}>Terms & Conditions</div>
                            <div style={{
                                fontSize: '0.85rem',
                                color: '#374151'
                            }}>{offer.terms}</div>
                        </div>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            alignItems: 'center',
                            paddingTop: '1rem',
                            borderTop: '1px solid #f1f5f9'
                        }}>
                            <button
                                onClick={() => onEditOffer(offer)}
                                className="action-button"
                                style={{
                                    padding: '0.5rem 1rem',
                                    fontSize: '0.8rem'
                                }}
                            >
                                Edit Offer
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Offers Statistics */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem'
            }}>
                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎁</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#3b82f6',
                        marginBottom: '0.25rem'
                    }}>{offersData.length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Total Offers</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#10b981',
                        marginBottom: '0.25rem'
                    }}>{offersData.filter(o => o.status === 'Active').length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Active Offers</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📅</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#f59e0b',
                        marginBottom: '0.25rem'
                    }}>{offersData.filter(o => o.status === 'Scheduled').length}</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Scheduled</div>
                </div>

                <div className="stats-card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>%</div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#8b5cf6',
                        marginBottom: '0.25rem'
                    }}>{Math.round(offersData.reduce((sum, offer) => sum + (typeof offer.discount === 'number' && offer.discount > 100 ? 0 : offer.discount || 0), 0) / offersData.length)}%</div>
                    <div style={{
                        fontSize: '0.925rem',
                        color: '#6b7280',
                        fontWeight: '500'
                    }}>Avg Discount</div>
                </div>
            </div>
        </div>
    );
};

export default Offers;