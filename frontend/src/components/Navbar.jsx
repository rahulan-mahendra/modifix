import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}
            style={{
                padding: isScrolled ? '0.75rem 2rem' : '1.25rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.3s ease'
            }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
                <img src={logo} alt="Modifix Logo" style={{ height: '40px' }} />
            </Link>

            {/* Desktop Menu */}
            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-menu">
                <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'var(--primary)' : 'var(--text-main)', fontWeight: 600 })}>Home</NavLink>
                <NavLink to="/shop" style={({ isActive }) => ({ color: isActive ? 'var(--primary)' : 'var(--text-main)', fontWeight: 600 })}>Shop</NavLink>
                <div style={{ width: '1px', height: '20px', background: 'var(--border)' }}></div>
                <Link to="/cart" style={{ position: 'relative' }}>
                    <ShoppingCart size={22} />
                </Link>
                <Link to="/login">
                    <User size={22} />
                </Link>
            </div>

            {/* Mobile Menu Toggle (Simplified for now) */}
            <button className="mobile-toggle" style={{ display: 'none' }}>
                <Menu size={24} />
            </button>
        </nav>
    );
};

export default Navbar;
