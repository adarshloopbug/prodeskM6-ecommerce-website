import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventory } from '../context/InventoryContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

const Admin = () => {
  const { products, addProduct, updateProduct, deleteProduct, resetInventory } = useInventory();
  const { orders } = useCart();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  // Navigation tabs
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'orders' | 'inventory'

  // New product form state
  const [newProduct, setNewProduct] = useState({
    title: '',
    brand: '',
    category: 'Phones',
    price: '',
    stock: '',
    discountPercentage: 0,
    description: '',
    thumbnail: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=600&auto=format&fit=crop&q=80',
    warrantyInformation: '1-Year Limited Warranty',
    shippingInformation: 'Standard Shipping 3-5 days'
  });

  // Inline edit state
  const [editProductId, setEditProductId] = useState(null);
  const [editFields, setEditFields] = useState({ price: '', stock: '' });

  // Calculate stats
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const totalInventory = products.length;

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' || name === 'discountPercentage' 
        ? parseFloat(value) || 0 
        : value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.title || !newProduct.price || !newProduct.stock) {
      alert('Please fill out Title, Price, and Stock.');
      return;
    }
    
    // Add default image array
    const productPayload = {
      ...newProduct,
      images: [newProduct.thumbnail]
    };
    
    addProduct(productPayload);
    
    // Reset form
    setNewProduct({
      title: '',
      brand: '',
      category: 'Phones',
      price: '',
      stock: '',
      discountPercentage: 0,
      description: '',
      thumbnail: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=600&auto=format&fit=crop&q=80',
      warrantyInformation: '1-Year Limited Warranty',
      shippingInformation: 'Standard Shipping 3-5 days'
    });

    alert('Product added successfully!');
  };

  const startInlineEdit = (product) => {
    setEditProductId(product.id);
    setEditFields({
      price: product.price,
      stock: product.stock
    });
  };

  const saveInlineEdit = (id) => {
    updateProduct(id, {
      price: parseFloat(editFields.price) || 0,
      stock: parseInt(editFields.stock) || 0
    });
    setEditProductId(null);
  };

  const handleOrderStatusChange = (orderId, newStatus) => {
    // We update the status in the orders array. 
    // Since orders are inside CartContext, let's create a local storage updater or context handler.
    // For extreme simplicity, we can load orders from localStorage, modify, and overwrite.
    const savedOrders = localStorage.getItem('shopzone_orders');
    if (savedOrders) {
      const ordersArray = JSON.parse(savedOrders);
      const updated = ordersArray.map((o) => 
        o.orderId === orderId ? { ...o, status: newStatus } : o
      );
      localStorage.setItem('shopzone_orders', JSON.stringify(updated));
      // Trigger a soft refresh by reloading page or updating state.
      // Since it's synced with localStorage, window.location.reload() will soft refresh
      window.location.reload();
    }
  };

  const clearAllOrders = () => {
    if (window.confirm('Are you sure you want to clear all order history?')) {
      localStorage.removeItem('shopzone_orders');
      window.location.reload();
    }
  };

  return (
    <div className="admin-portal-page" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '0.5rem' }}>
            Admin Portal ⚙️
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Superuser Control Panel. Manage inventory, orders, and review sales performance.
          </p>
        </div>
        <button className="auth-nav-btn" onClick={() => navigate('/shop')}>
          Go to Shop
        </button>
      </header>

      {/* Tabs Menu */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: '2.5rem', gap: '2rem' }}>
        <button 
          style={{ background: 'none', border: 'none', padding: '0.75rem 0', fontWeight: 600, color: activeTab === 'dashboard' ? 'var(--text-primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'dashboard' ? '2px solid var(--accent)' : 'none', cursor: 'pointer' }}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard & Statistics
        </button>
        <button 
          style={{ background: 'none', border: 'none', padding: '0.75rem 0', fontWeight: 600, color: activeTab === 'orders' ? 'var(--text-primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'orders' ? '2px solid var(--accent)' : 'none', cursor: 'pointer' }}
          onClick={() => setActiveTab('orders')}
        >
          Orders Manager ({totalOrders})
        </button>
        <button 
          style={{ background: 'none', border: 'none', padding: '0.75rem 0', fontWeight: 600, color: activeTab === 'inventory' ? 'var(--text-primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'inventory' ? '2px solid var(--accent)' : 'none', cursor: 'pointer' }}
          onClick={() => setActiveTab('inventory')}
        >
          Inventory Catalog ({totalInventory})
        </button>
      </div>

      {/* Tab: Dashboard */}
      {activeTab === 'dashboard' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '3rem' }}>
            <div className="feature-card" style={{ padding: '2rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Total Sales Revenue</span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '0.5rem' }}>{formatPrice(totalSales)}</h2>
            </div>
            <div className="feature-card" style={{ padding: '2rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Orders Placed</span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '0.5rem' }}>{totalOrders}</h2>
            </div>
            <div className="feature-card" style={{ padding: '2rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Catalog Products</span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '0.5rem' }}>{totalInventory}</h2>
            </div>
          </div>

          <div className="checkout-details-card">
            <h3 style={{ marginBottom: '1rem' }}>Developer Admin Shortcuts</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Useful quick actions to populate mock details or reset local storage entries.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="auth-nav-btn" onClick={resetInventory} style={{ borderColor: 'var(--warning)', color: 'var(--warning)' }}>
                Revert Catalog to Default (9 Items)
              </button>
              <button className="auth-nav-btn" onClick={clearAllOrders} style={{ borderColor: 'var(--error)', color: 'var(--error)' }}>
                Clear Order History
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Orders Manager */}
      {activeTab === 'orders' && (
        <div>
          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <p style={{ color: 'var(--text-secondary)' }}>No orders have been placed on this site yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {orders.map((order, idx) => (
                <div key={idx} className="checkout-details-card" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <strong>Order ID: #SZ-{order.orderId}</strong>
                      <span style={{ marginLeft: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Date: {order.date}</span>
                    </div>
                    <div>
                      <span style={{ marginRight: '0.5rem', fontSize: '0.85rem' }}>Update Status:</span>
                      <select 
                        className="currency-select"
                        style={{ fontSize: '0.8rem', padding: '0.2rem 1.5rem 0.2rem 0.4rem', border: '1px solid var(--border)', margin: '0' }}
                        value={order.status}
                        onChange={(e) => handleOrderStatusChange(order.orderId, e.target.value)}
                        aria-label="Update order status"
                      >
                        <option value="Processing Delivery">Processing Delivery</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', fontSize: '0.9rem' }}>
                    <div>
                      <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Customer Details</h4>
                      <div><strong>{order.shippingDetails.name}</strong></div>
                      <div style={{ color: 'var(--text-secondary)' }}>{order.shippingDetails.address}</div>
                      <div style={{ color: 'var(--text-secondary)' }}>Phone: +91 {order.shippingDetails.phone}</div>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Total Cost: {formatPrice(order.total)}</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.85rem' }}>
                        {order.items.map((item) => (
                          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>{item.title} <span style={{ color: 'var(--text-muted)' }}>x{item.quantity}</span></span>
                            <span>{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Inventory Catalog */}
      {activeTab === 'inventory' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '2.5rem', alignItems: 'start' }}>
          {/* Add Product Form */}
          <div className="checkout-details-card">
            <h3 style={{ marginBottom: '1.5rem' }}>Add New Product</h3>
            <form onSubmit={handleFormSubmit}>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="form-label" style={{ fontSize: '0.75rem' }}>Product Title</label>
                <input 
                  type="text" 
                  name="title"
                  className="form-input"
                  style={{ padding: '0.65rem 0.85rem', fontSize: '0.9rem' }}
                  value={newProduct.title}
                  onChange={handleFormChange}
                  placeholder="Samsung Galaxy Book 4"
                  required
                />
              </div>

              <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Brand</label>
                  <input 
                    type="text" 
                    name="brand"
                    className="form-input"
                    style={{ padding: '0.65rem 0.85rem', fontSize: '0.9rem' }}
                    value={newProduct.brand}
                    onChange={handleFormChange}
                    placeholder="Samsung"
                  />
                </div>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Category</label>
                  <select 
                    name="category"
                    className="category-select"
                    style={{ padding: '0.65rem 2rem 0.65rem 0.85rem', fontSize: '0.9rem', width: '100%', minWidth: 'auto' }}
                    value={newProduct.category}
                    onChange={handleFormChange}
                    aria-label="Product category"
                  >
                    <option value="Phones">Phones</option>
                    <option value="Laptops">Laptops</option>
                    <option value="Audio">Audio</option>
                    <option value="Appliances">Appliances</option>
                    <option value="Kitchen">Kitchen</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Price (USD)</label>
                  <input 
                    type="number" 
                    name="price"
                    className="form-input"
                    style={{ padding: '0.65rem 0.85rem', fontSize: '0.9rem' }}
                    value={newProduct.price}
                    onChange={handleFormChange}
                    placeholder="899"
                    min="1"
                    required
                  />
                </div>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Stock Units</label>
                  <input 
                    type="number" 
                    name="stock"
                    className="form-input"
                    style={{ padding: '0.65rem 0.85rem', fontSize: '0.9rem' }}
                    value={newProduct.stock}
                    onChange={handleFormChange}
                    placeholder="25"
                    min="1"
                    required
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="form-label" style={{ fontSize: '0.75rem' }}>Image URL</label>
                <input 
                  type="text" 
                  name="thumbnail"
                  className="form-input"
                  style={{ padding: '0.65rem 0.85rem', fontSize: '0.9rem' }}
                  value={newProduct.thumbnail}
                  onChange={handleFormChange}
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" style={{ fontSize: '0.75rem' }}>Description</label>
                <textarea 
                  name="description"
                  className="form-textarea"
                  style={{ padding: '0.65rem 0.85rem', fontSize: '0.9rem', minHeight: '80px' }}
                  value={newProduct.description}
                  onChange={handleFormChange}
                  placeholder="Provide product details..."
                ></textarea>
              </div>

              <button type="submit" className="btn-submit" style={{ padding: '0.85rem' }}>
                Add Product
              </button>
            </form>
          </div>

          {/* List Products */}
          <div className="checkout-details-card" style={{ padding: '1.5rem', maxHeight: '600px', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Inventory List</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {products.map((product) => (
                <div 
                  key={product.id} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    borderBottom: '1px solid var(--border)', 
                    paddingBottom: '1rem', 
                    gap: '1rem' 
                  }}
                >
                  <div style={{ flexGrow: 1 }}>
                    <strong style={{ fontSize: '0.95rem' }}>{product.title}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', gap: '1rem', marginTop: '0.2rem' }}>
                      <span>Category: {product.category}</span>
                      
                      {editProductId === product.id ? (
                        <span style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
                          Price: $
                          <input 
                            type="number" 
                            style={{ width: '60px', padding: '0.1rem', border: '1px solid var(--border)', fontSize: '0.8rem' }}
                            value={editFields.price}
                            onChange={(e) => setEditFields(prev => ({ ...prev, price: e.target.value }))}
                            aria-label="Edit price"
                          />
                          Stock: 
                          <input 
                            type="number" 
                            style={{ width: '50px', padding: '0.1rem', border: '1px solid var(--border)', fontSize: '0.8rem' }}
                            value={editFields.stock}
                            onChange={(e) => setEditFields(prev => ({ ...prev, stock: e.target.value }))}
                            aria-label="Edit stock"
                          />
                        </span>
                      ) : (
                        <span>
                          Price: {formatPrice(product.price)} | Stock: {product.stock}
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {editProductId === product.id ? (
                      <button 
                        className="auth-nav-btn" 
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', borderColor: 'var(--success)', color: 'var(--success)' }}
                        onClick={() => saveInlineEdit(product.id)}
                      >
                        Save
                      </button>
                    ) : (
                      <button 
                        className="auth-nav-btn" 
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        onClick={() => startInlineEdit(product)}
                      >
                        Edit
                      </button>
                    )}
                    <button 
                      className="auth-nav-btn" 
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', borderColor: 'rgba(220, 38, 38, 0.3)', color: 'var(--error)' }}
                      onClick={() => {
                        if (window.confirm(`Delete ${product.title}?`)) {
                          deleteProduct(product.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
