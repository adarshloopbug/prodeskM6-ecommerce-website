import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-image-container">
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          className="product-card-img"
          loading="lazy"
        />
        {product.discountPercentage > 10 && (
          <span className="product-card-badge">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>
      
      <div className="product-card-info">
        <span className="product-card-cat">{product.category}</span>
        <h3 className="product-card-title">{product.title}</h3>
        
        <div className="product-card-footer">
          <span className="product-card-price">{formatPrice(product.price)}</span>
          <span className="view-details-indicator">
            Details
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth="2" 
              stroke="currentColor" 
              width="16" 
              height="16"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" 
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
