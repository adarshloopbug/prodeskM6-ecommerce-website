import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <section className="hero-section">
        <span className="hero-tag">Aesthetic & Minimalist</span>
        <h1 className="hero-title">
          Curated Essentials For The Modern Space
        </h1>
        <p className="hero-subtitle">
          Experience a refined collection of high-quality items designed to elevate your everyday routines. Minimal design, maximal utility.
        </p>
        <button 
          className="hero-cta" 
          onClick={() => navigate('/shop')}
        >
          Explore Collection
        </button>
      </section>

      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">✨</div>
          <h3 className="feature-title">Pure Design</h3>
          <p className="feature-desc">
            No clutter. No unnecessary details. Every single product in our catalog matches a strict minimalistic design philosophy.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🍃</div>
          <h3 className="feature-title">Ethical Sourcing</h3>
          <p className="feature-desc">
            We partner with small-batch manufacturers to deliver goods that are responsibly manufactured and built to last.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📦</div>
          <h3 className="feature-title">Carbon Neutral</h3>
          <p className="feature-desc">
            Every shipment is calculated and fully offset with verified ecological projects, ensuring a lighter footprint.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
