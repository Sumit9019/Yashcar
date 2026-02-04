import React from 'react';
import './AdminCarCard.css';

const AdminCarCard = ({ car, onEdit, onDelete }) => {
    const formatPrice = (price) => {
        if (!price && price !== 0) return 'N/A';
        return new Intl.NumberFormat('en-IN').format(price);
    };

    const image = car.images && car.images.length > 0 ? car.images[0] : '/placeholder-car.jpg';

    return (
        <div className="admin-car-card">
            <div className="card-image-section">
                <span className="availability-badge">available</span>
                <img src={image} alt={car.model} className="car-image" />
                <div className="card-actions-overlay">
                    <button className="action-btn edit" onClick={() => onEdit(car)} title="Edit">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                        </svg>
                    </button>
                    <button className="action-btn delete" onClick={() => onDelete(car.id)} title="Delete">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </div>

            <div className="card-details-section">
                <div className="car-title-block">
                    <h3 className="car-model">{car.model}</h3>
                    <p className="car-brand">{car.brand || car.title}</p>
                </div>

                <div className="car-specs-grid">
                    <div className="spec-item">
                        <span className="spec-icon">📅</span>
                        <span>{car.year}</span>
                    </div>
                    <div className="spec-item">
                        <span className="spec-icon">⛽</span>
                        <span>{car.fuelType}</span>
                    </div>
                    <div className="spec-item">
                        <span className="spec-icon">⚙️</span>
                        <span>{car.transmission}</span>
                    </div>
                    <div className="spec-item">
                        <span className="spec-icon">🛣️</span>
                        <span>{car.mileage || car.kmDriven} km</span>
                    </div>
                </div>

                <div className="card-divider"></div>

                <div className="card-footer">
                    <span className="car-price">₹ {formatPrice(car.price)}</span>
                    <span className="verified-badge">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AdminCarCard;
