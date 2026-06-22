import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useInventory } from '../context/InventoryContext';

const Shop = () => {
  const { products } = useInventory();
  const [loading] = useState(false);
  const [error] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter products based on search term and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Extract unique categories from product list
  const categories = ['all', ...new Set(products.map((p) => p.category))];

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h2 style={{ color: 'var(--error)', marginBottom: '1rem' }}>Error loading shop</h2>
        <p>{error}</p>
        <button 
          className="auth-nav-btn" 
          style={{ marginTop: '1rem' }}
          onClick={() => window.location.reload()}
        >
          Retry Loading
        </button>
      </div>
    );
  }

  return (
    <div className="shop-page">
      <header className="shop-header">
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-1px' }}>Shop Collection</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Explore our range of carefully designed aesthetic goods.</p>
        </div>

        <div className="shop-controls">
          <div className="search-input-wrapper">
            <svg 
              className="search-icon-svg"
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth="2" 
              stroke="currentColor" 
              width="18" 
              height="18"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search products..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select 
            className="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </header>

      {loading ? (
        <div className="skeleton-loader">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="skeleton-card">
              <div className="skeleton-image"></div>
              <div className="skeleton-text tiny"></div>
              <div className="skeleton-text"></div>
              <div className="skeleton-text short"></div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>No products found</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your search filters or category selections.</p>
        </div>
      ) : (
        <main className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </main>
      )}
    </div>
  );
};

export default Shop;
