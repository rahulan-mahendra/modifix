import React from 'react';
import { Mail, Github, Twitter, Instagram } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer style={{
            padding: '5rem 5% 2rem',
            background: 'var(--bg-dark)',
            borderTop: '1px solid var(--border)',
            color: 'var(--text-main)'
        }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '4rem',
                marginBottom: '4rem'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <img src={logo} alt="Modifix Logo" style={{ height: '45px', width: 'fit-content' }} />
                    <p style={{ color: 'var(--text-muted)' }}>
                        Premium custom and carbon fibre components for the elite motorcycle enthusiast. Dreams Beyond a Bike Fanatic.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="#" style={{ color: 'var(--text-muted)' }}><Twitter size={20} /></a>
                        <a href="#" style={{ color: 'var(--text-muted)' }}><Instagram size={20} /></a>
                        <a href="#" style={{ color: 'var(--text-muted)' }}><Github size={20} /></a>
                    </div>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <li><a href="/" style={{ color: 'var(--text-muted)' }}>Home</a></li>
                        <li><a href="/shop" style={{ color: 'var(--text-muted)' }}>Shop</a></li>
                        <li><a href="/cart" style={{ color: 'var(--text-muted)' }}>Cart</a></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Newsletter</h4>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Get updates on new parts and custom builds.</p>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <input
                            type="email"
                            placeholder="Email address"
                            style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border)',
                                padding: '0.75rem 1rem',
                                borderRadius: '8px',
                                color: 'var(--text-main)',
                                flex: 1
                            }}
                        />
                        <button className="btn-primary" style={{ padding: '0.75rem' }}>
                            <Mail size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <div style={{
                paddingTop: '2rem',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                fontSize: '0.9rem',
                color: 'var(--text-dim)'
            }}>
                <p>&copy; 2024 Modifix Performance. All rights reserved.</p>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
