import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useInventory } from '../context/InventoryContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();
  const { products } = useInventory();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const foundProduct = products.find((p) => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      setError('Product not found.');
    }
    setLoading(false);
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail
    });
    
    // Animate button success state
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h2 style={{ color: 'var(--error)', marginBottom: '1rem' }}>Product Error</h2>
        <p>{error}</p>
        <button className="btn-back-shop" onClick={() => navigate('/shop')} style={{ marginTop: '1.5rem' }}>
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <main className="detail-layout">
        <div className="detail-img-container">
          <img 
            src={product.images && product.images.length > 0 ? product.images[0] : product.thumbnail} 
            alt={product.title} 
            className="detail-img"
          />
        </div>

        <div className="detail-info">
          <span className="detail-cat">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          
          <div className="detail-rating">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              width="18" 
              height="18"
            >
              <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
            </svg>
            <span>{product.rating} / 5.0</span>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>({product.reviews?.length || 12} reviews)</span>
          </div>

          <div className="detail-price">
            {formatPrice(product.price)}
          </div>

          <p className="detail-description">{product.description}</p>

          <div className="detail-meta-box">
            <div className="meta-item">
              <span>Brand</span>
              <span>{product.brand || 'Premium Edition'}</span>
            </div>
            <div className="meta-item">
              <span>Availability</span>
              <span style={{ color: product.stock > 0 ? 'var(--success)' : 'var(--error)' }}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>
            <div className="meta-item">
              <span>Warranty</span>
              <span>{product.warrantyInformation || '1-Year Limited'}</span>
            </div>
            <div className="meta-item">
              <span>Shipping</span>
              <span>{product.shippingInformation || 'Ships in 3-5 days'}</span>
            </div>
          </div>

          <div className="detail-actions">
            <button 
              className="btn-add-cart"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              style={{ backgroundColor: added ? 'var(--success)' : 'var(--accent)', borderColor: added ? 'var(--success)' : 'var(--accent)' }}
            >
              {added ? (
                <>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    strokeWidth="2.5" 
                    stroke="currentColor" 
                    width="18" 
                    height="18"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  Added to Cart
                </>
              ) : (
                'Add to Cart'
              )}
            </button>
            <button className="btn-back-shop" onClick={() => navigate('/shop')}>
              Back
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
