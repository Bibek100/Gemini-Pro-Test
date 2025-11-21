```javascript
import React, { useState } from 'react';
import './ListingCard.css';

const ListingCard = ({ data }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="listing-card group">
      <div className="image-container">
        <img src={data.image} alt={data.location} className="listing-image" />
        <button 
            className="favorite-button" 
            onClick={toggleFavorite}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <svg 
            viewBox="0 0 32 32" 
            xmlns="http://www.w3.org/2000/svg" 
            className={isFavorite ? "heart-icon active" : "heart-icon"}
            aria-hidden="true" 
            role="presentation" 
            focusable="false"
          >
            <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"></path>
          </svg>
        </button>
        {data.guestFavorite && (
            <div className="guest-favorite">
                <span className="gf-text">Guest favorite</span>
            </div>
        )}
      </div>
      <div className="listing-details">
        <div className="listing-header">
          <div className="listing-location">{data.location}</div>
          <div className="listing-rating">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{display: 'block', height: '12px', width: '12px', fill: 'currentColor'}} aria-hidden="true" role="presentation" focusable="false"><path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 0 0-.54 1.736l7.293 6.815-1.991 9.692a1 1 0 0 0 1.473 1.07L16 24.25l8.655 4.797a1 1 0 0 0 1.473-1.07l-1.991-9.692 7.293-6.815a1 1 0 0 0-.54-1.736l-9.86-1.27-4.124-8.885a1 1 0 0 0-1.8 0z"></path></svg>
            <span>{data.rating}</span>
          </div>
        </div>
        <div className="listing-info">{data.distance}</div>
        <div className="listing-info">{data.dates}</div>
        <div className="listing-price">
          <span className="price-amount">${data.price}</span> <span className="price-unit">night</span>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
```
