import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, Mail, Github, Twitter, Instagram } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from './features/auth/authSlice';
import { getCart } from './features/cart/cartSlice';
import logo from './assets/logo.png';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';

function App() {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (user) {
      dispatch(getCart());
    }
  }, [user, dispatch]);

  const onLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-dark)' }}>
      {/* Fixed Navbar */}
      <nav className={`${isScrolled ? 'glass' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: isScrolled ? '0.75rem 2rem' : '1.25rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transition: 'all 0.3s ease',
          background: isScrolled ? 'var(--bg-nav)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled ? '1px solid var(--border)' : 'none'
        }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="Modifix Logo" style={{ height: '40px' }} />
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-menu">
          <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'var(--primary)' : 'var(--text-main)', fontWeight: 600 })}>Home</NavLink>
          <NavLink to="/shop" style={({ isActive }) => ({ color: isActive ? 'var(--primary)' : 'var(--text-main)', fontWeight: 600 })}>Shop</NavLink>
          <div style={{ width: '1px', height: '20px', background: 'var(--border)' }}></div>
          <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <ShoppingCart size={22} />
            {cartItems && cartItems.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-12px',
                background: 'var(--primary)',
                color: '#000',
                fontSize: '0.7rem',
                fontWeight: 700,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--bg-nav)'
              }}>
                {cartItems.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </Link>
          {user ? (
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <Link to="/orders" style={{ color: 'var(--text-main)', fontWeight: 600 }}>My Orders</Link>
              <button onClick={onLogout} style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login">
              <User size={22} />
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle (Simplified) */}
        <button style={{ display: 'none' }}>
          <Menu size={24} />
        </button>
      </nav>

      {/* Main Content Area */}
      <main style={{ flex: 1, paddingTop: '80px', paddingBottom: '60px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/order/:id" element={<OrderDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      {/* Fixed Footer */}
      <footer style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '1rem 2rem',
        background: 'rgba(10, 10, 10, 0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border)',
        color: 'var(--text-dim)',
        zIndex: 40,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.8rem'
      }}>
        <p>&copy; 2024 Modifix Performance.</p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" style={{ color: 'inherit' }}>Privacy</a>
          <a href="#" style={{ color: 'inherit' }}>Terms</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
