import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart, shippingDetails, addOrder } = useCart();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId] = useState(() => Math.floor(100000 + Math.random() * 900000));
  const [invoiceDate] = useState(() => {
    const today = new Date();
    return today.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  });

  // Save cart details before confirming
  const [finalItems] = useState([...cartItems]);
  const [finalTotal] = useState(cartTotal);

  // Simulation states
  const [processing, setProcessing] = useState(false);

  // If no shipping details, redirect
  if (!shippingDetails) {
    return <Navigate to="/shipping" replace />;
  }

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    setProcessing(true);

    setTimeout(() => {
      addOrder({
        orderId: orderId,
        date: invoiceDate,
        items: finalItems,
        total: finalTotal,
        shippingDetails: shippingDetails,
        status: 'Processing Delivery'
      });
      setProcessing(false);
      clearCart();
      setOrderConfirmed(true);
    }, 1500);
  };

  if (orderConfirmed) {
    return (
      <div className="checkout-container" style={{ maxWidth: '750px' }}>
        <div className="success-icon-box" style={{ marginBottom: '1.5rem' }}>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth="3" 
            stroke="currentColor" 
            width="32" 
            height="32"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
        <h1 className="checkout-title" style={{ marginBottom: '0.5rem' }}>Order Placed Successfully</h1>
        <p className="checkout-text" style={{ marginBottom: '2rem' }}>
          Thank you! Your Cash on Delivery order has been registered, and a billing receipt has been generated below.
        </p>

        {/* Dynamic Billing Receipt */}
        <div className="receipt-box">
          <div className="receipt-header">
            <div>
              <div className="receipt-logo">Shop<span>Zone</span></div>
              <span className="receipt-badge-paid" style={{ backgroundColor: 'rgba(227, 160, 8, 0.1)', borderColor: 'var(--warning)', color: 'var(--warning)' }}>
                Pay on Delivery
              </span>
            </div>
            <div className="receipt-meta">
              <div><strong>Order ID:</strong> SZ-{orderId}</div>
              <div><strong>Date:</strong> {invoiceDate}</div>
              <div><strong>Payment:</strong> Cash on Delivery (COD)</div>
            </div>
          </div>

          <div className="receipt-details">
            <div>
              <div className="receipt-title">Billed To</div>
              <strong>{shippingDetails.name}</strong>
              <div style={{ marginTop: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.4' }}>
                {shippingDetails.address}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="receipt-title">Contact</div>
              <div>+91 {shippingDetails.phone}</div>
              <div>PIN: {shippingDetails.pincode}</div>
            </div>
          </div>

          <table className="receipt-table">
            <thead>
              <tr>
                <th style={{ width: '50%' }}>Item Description</th>
                <th style={{ textAlign: 'center', width: '15%' }}>Qty</th>
                <th style={{ textAlign: 'right', width: '15%' }}>Unit Price</th>
                <th style={{ textAlign: 'right', width: '20%' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {finalItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td style={{ textAlign: 'center' }}>{item.quantity}</td>
                  <td style={{ textAlign: 'right' }}>{formatPrice(item.price)}</td>
                  <td style={{ textAlign: 'right' }}>{formatPrice(item.price * item.quantity)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="receipt-totals">
            <div className="receipt-total-row">
              <span>Subtotal</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>
            <div className="receipt-total-row">
              <span>Shipping</span>
              <span style={{ color: 'var(--success)' }}>Free</span>
            </div>
            <div className="receipt-total-row grand">
              <span>Grand Total</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Please keep {formatPrice(finalTotal)} cash ready at the time of delivery. Thank you!
          </div>
        </div>

        <button className="hero-cta" onClick={() => navigate('/shop')} style={{ marginTop: '2rem' }}>
          Continue Shopping
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>No items to checkout</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Please add products to your cart before checking out.</p>
        <button className="hero-cta" onClick={() => navigate('/shop')}>
          Browse Shop
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '2.5rem', textAlign: 'center' }}>
        Review & Pay
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '3rem', alignItems: 'start' }}>
        <div>
          {/* Shipping Address Summary */}
          <div className="checkout-details-card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Delivery Address</span>
              <button 
                onClick={() => navigate('/shipping')} 
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.8rem', textDecoration: 'underline', cursor: 'pointer', fontWeight: 500 }}
              >
                Edit Address
              </button>
            </h2>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.2' }}>
              <strong>{shippingDetails.name}</strong>
              <span style={{ lineHeight: '1.4' }}>{shippingDetails.address}</span>
              <span style={{ marginTop: '0.25rem' }}><strong>Phone:</strong> +91 {shippingDetails.phone}</span>
              <span><strong>Pincode:</strong> {shippingDetails.pincode}</span>
            </div>
          </div>

          {/* Cash on Delivery Details */}
          <div className="checkout-details-card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
              Payment Method
            </h2>
            
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', padding: '1.25rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '1.75rem', marginTop: '0.1rem' }}>💵</div>
              <div>
                <strong style={{ fontSize: '1.05rem', display: 'block', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
                  Cash on Delivery (COD)
                </strong>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  No online payment is required right now. You will pay the courier in cash when your package is delivered to your doorstep.
                </p>
              </div>
            </div>

            <form onSubmit={handleConfirmOrder} style={{ marginTop: '2rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                <input 
                  type="checkbox" 
                  id="cod-terms" 
                  style={{ marginTop: '0.2rem', cursor: 'pointer' }} 
                  required 
                />
                <label htmlFor="cod-terms" style={{ cursor: 'pointer', lineHeight: '1.4' }}>
                  I confirm that the shipping details are correct and I agree to pay <strong>{formatPrice(cartTotal)}</strong> in cash upon delivery.
                </label>
              </div>

              <button 
                type="submit" 
                className="btn-submit"
                disabled={processing}
                style={{ padding: '1.15rem' }}
              >
                {processing ? 'Processing Order...' : `Confirm COD Order (${formatPrice(cartTotal)})`}
              </button>
            </form>
          </div>
        </div>

        {/* Right Sidebar - Summary */}
        <aside>
          <div className="checkout-details-card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
              Order Review
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '250px', overflowY: 'auto', paddingRight: '0.5rem', marginBottom: '1.25rem' }}>
              {cartItems.map((item) => (
                <div key={item.id} className="checkout-summary-item" style={{ fontSize: '0.85rem', marginBottom: '0' }}>
                  <span>{item.title} <span style={{ color: 'var(--text-muted)' }}>x{item.quantity}</span></span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="checkout-summary-item total-line" style={{ marginTop: '0', paddingTop: '1rem' }}>
              <span>Grand Total</span>
              <span style={{ fontSize: '1.15rem', fontWeight: 800 }}>{formatPrice(cartTotal)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
