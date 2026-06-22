import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

const Orders = () => {
  const { orders } = useCart();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
      <div className="empty-cart-state" style={{ padding: '6rem 1rem' }}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth="1.5" 
          stroke="currentColor" 
          width="64" 
          height="64"
          style={{ margin: '0 auto 1.5rem auto', color: 'var(--text-muted)' }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 0 13.5 2.25H15c1.03 0 1.9.693 2.166 1.638m-7.377 2.24c-.09.33-.139.678-.139 1.037 0 2.22 1.806 4.02 4.02 4.02 2.22 0 4.02-1.8 4.02-4.02 0-.36-.048-.707-.14-1.037M12 9.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
        </svg>
        <h2>No Orders Found</h2>
        <p>You haven't placed any orders yet. Explore our collection to find your next purchase.</p>
        <button className="hero-cta" onClick={() => navigate('/shop')}>
          Browse Shop
        </button>
      </div>
    );
  }

  return (
    <div className="orders-page" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '0.5rem' }}>
          Order History
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Track and review your previously placed orders.
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {orders.map((order, idx) => (
          <div 
            key={idx} 
            className="checkout-details-card" 
            style={{ padding: '0', overflow: 'hidden' }}
          >
            {/* Order Card Header */}
            <div 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                flexWrap: 'wrap', 
                gap: '1rem', 
                padding: '1.25rem 1.5rem', 
                backgroundColor: 'var(--bg-secondary)', 
                borderBottom: '1px solid var(--border)' 
              }}
            >
              <div style={{ display: 'flex', gap: '2rem', fontSize: '0.85rem' }}>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem' }}>Order Date</span>
                  <strong>{order.date}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem' }}>Order ID</span>
                  <strong>#SZ-{order.orderId}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem' }}>Total Paid</span>
                  <strong>{formatPrice(order.total)}</strong>
                </div>
              </div>
              
              <div style={{ textAlign: 'right' }}>
                <span 
                  style={{ 
                    display: 'inline-block', 
                    padding: '0.25rem 0.6rem', 
                    fontSize: '0.75rem', 
                    fontWeight: 700, 
                    borderRadius: 'var(--radius-sm)', 
                    backgroundColor: 'rgba(227, 160, 8, 0.1)', 
                    color: 'var(--warning)', 
                    textTransform: 'uppercase' 
                  }}
                >
                  {order.status}
                </span>
              </div>
            </div>

            {/* Order Card Body */}
            <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '2rem' }}>
              {/* Items List */}
              <div>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.5px', marginBottom: '1rem' }}>
                  Items Ordered
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {order.items.map((item) => (
                    <div 
                      key={item.id} 
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        fontSize: '0.9rem', 
                        borderBottom: '1px dashed var(--border)', 
                        paddingBottom: '0.5rem' 
                      }}
                    >
                      <span>{item.title} <span style={{ color: 'var(--text-muted)' }}>x{item.quantity}</span></span>
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Details */}
              <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '2rem' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.5px', marginBottom: '1rem' }}>
                  Delivery Address
                </h4>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  <strong>{order.shippingDetails.name}</strong>
                  <div style={{ marginTop: '0.2rem' }}>{order.shippingDetails.address}</div>
                  <div style={{ marginTop: '0.2rem' }}><strong>Phone:</strong> +91 {order.shippingDetails.phone}</div>
                  <div><strong>Pincode:</strong> {order.shippingDetails.pincode}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
