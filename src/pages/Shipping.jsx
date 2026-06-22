import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Shipping = () => {
  const { shippingDetails, saveShippingDetails } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: shippingDetails?.name || '',
    address: shippingDetails?.address || '',
    phone: shippingDetails?.phone || '',
    pincode: shippingDetails?.pincode || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.phone || !formData.pincode) {
      return;
    }
    saveShippingDetails(formData);
    navigate('/checkout');
  };

  return (
    <div className="shipping-page" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <header className="form-header" style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '0.5rem' }}>
          Delivery Address
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Please provide your billing and shipping details below.
        </p>
      </header>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="shipping-name" className="form-label">Full Name</label>
          <input 
            type="text" 
            id="shipping-name"
            name="name"
            className="form-input"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="shipping-address" className="form-label">Billing/Shipping Address</label>
          <textarea 
            id="shipping-address"
            name="address"
            className="form-textarea"
            value={formData.address}
            onChange={handleChange}
            placeholder="123 Minimalist Lane, Apartment 4B, Sector 62"
            required
          ></textarea>
        </div>

        <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label htmlFor="shipping-phone" className="form-label">Phone Number</label>
            <input 
              type="tel" 
              id="shipping-phone"
              name="phone"
              className="form-input"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9876543210"
              pattern="[0-9]{10}"
              title="Please enter a valid 10-digit phone number"
              required
            />
          </div>
          <div>
            <label htmlFor="shipping-pincode" className="form-label">Pincode</label>
            <input 
              type="text" 
              id="shipping-pincode"
              name="pincode"
              className="form-input"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="110001"
              pattern="[0-9]{6}"
              title="Please enter a valid 6-digit postal pincode"
              required
            />
          </div>
        </div>

        <button type="submit" className="btn-submit" style={{ marginTop: '1.5rem', padding: '1.15rem' }}>
          Proceed to Review
        </button>
      </form>
    </div>
  );
};

export default Shipping;
