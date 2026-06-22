import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { InventoryProvider } from './context/InventoryContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import GlobalKeydownHandler from './components/GlobalKeydownHandler';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Shipping from './pages/Shipping';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Admin from './pages/Admin';

function App() {
  return (
    <AuthProvider>
      <CurrencyProvider>
        <InventoryProvider>
          <CartProvider>
            <BrowserRouter>
            <GlobalKeydownHandler />
            <div className="app-container">
              <Navbar />
            
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route 
                  path="/shipping" 
                  element={
                    <ProtectedRoute>
                      <Shipping />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/checkout" 
                  element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/orders" 
                  element={
                    <ProtectedRoute>
                      <Orders />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin" 
                  element={<Admin />} 
                />
              </Routes>
            </main>

            <footer className="footer">
              <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} ShopZone SPA. Designed with minimalist aesthetics.</p>
              </div>
            </footer>
            </div>
          </BrowserRouter>
        </CartProvider>
        </InventoryProvider>
      </CurrencyProvider>
    </AuthProvider>
  );
}

export default App;
