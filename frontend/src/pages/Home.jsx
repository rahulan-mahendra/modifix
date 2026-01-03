import React, { useEffect } from 'react';
import { ArrowRight, Zap, Shield, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { getProducts } from '../features/products/productSlice';

const Home = () => {
    const dispatch = useDispatch();
    const { products, isLoading } = useSelector((state) => state.product);

    useEffect(() => {
        dispatch(getProducts());
    }, [dispatch]);

    // Use top 3 products for featured section
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero" style={{
                height: '90vh',
                display: 'flex',
                alignItems: 'center',
                padding: '0 5%',
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.9)), url("https://images.unsplash.com/photo-1558980394-4c7c9299fe96?q=80&w=1920&auto=format&fit=crop") center/cover no-repeat'
            }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ maxWidth: '700px', zIndex: 1 }}
                >
                    <div style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '2px', marginBottom: '1rem', textTransform: 'uppercase' }}>
                        Dreams Beyond a Bike Fanatic
                    </div>
                    <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
                        Engineered for <span style={{ color: 'var(--primary)' }}>Performance</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '500px' }}>
                        Premium custom and carbon fibre parts for those who demand nothing but the absolute best.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <Link to="/shop" className="btn-primary">
                            Explore Shop <ArrowRight size={20} />
                        </Link>
                        <Link to="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                            Our Story
                        </Link>
                    </div>
                </motion.div>

                {/* Decorative glow */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    right: '-10%',
                    width: '600px',
                    height: '600px',
                    background: 'var(--primary-glow)',
                    filter: 'blur(150px)',
                    borderRadius: '50%',
                    zIndex: 0
                }}></div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '5rem 5%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                <div style={{ padding: '2rem', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <Zap color="var(--primary)" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>Instant Performance</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Unlock your bike's true potential with our custom engineered components.</p>
                </div>
                <div style={{ padding: '2rem', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <Shield color="var(--primary)" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>Carbon Strength</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Lightweight materials with aerospace-grade durability and finish.</p>
                </div>
                <div style={{ padding: '2rem', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <Rocket color="var(--primary)" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>Precision Fit</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Each part is meticulously crafted for seamless integration with your build.</p>
                </div>
            </section>

            {/* Featured Products */}
            <section style={{ padding: '5rem 5%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem' }}>Featured <span style={{ color: 'var(--primary)' }}>Gear</span></h2>
                        <p style={{ color: 'var(--text-muted)' }}>Handpicked selection of our top performing parts</p>
                    </div>
                    <Link to="/shop" style={{ color: 'var(--primary)', fontWeight: 600 }}>View All Products</Link>
                </div>

                {isLoading ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--primary)' }}>Loading Premium Gear...</div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {featuredProducts.length > 0 ? featuredProducts.map((product) => (
                            <div key={product._id} className="product-card" style={{
                                background: 'var(--bg-card)',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                border: '1px solid var(--border)',
                                transition: 'var(--transition-fast)'
                            }}>
                                <Link to={`/product/${product._id}`} style={{ height: '300px', overflow: 'hidden', display: 'block' }}>
                                    <img
                                        src={`https://picsum.photos/seed/${product._id}/500/500`}
                                        alt={product.productname}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </Link>
                                <div style={{ padding: '1.5rem' }}>
                                    <Link to={`/product/${product._id}`}>
                                        <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{product.productname}</h4>
                                    </Link>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--primary)' }}>₹{product.price.toLocaleString()}</span>
                                        <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div style={{ color: 'var(--text-muted)' }}>No products found.</div>
                        )}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
