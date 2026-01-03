import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Search, Filter, ChevronDown, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { getProducts } from '../features/products/productSlice';
import { addToCart } from '../features/cart/cartSlice';

const Shop = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { products, isLoading } = useSelector((state) => state.product);
    const { user } = useSelector((state) => state.auth);

    const handleAddToCart = (product) => {
        if (!user) {
            navigate('/login?redirect=shop');
            return;
        }
        dispatch(addToCart({
            productId: product._id,
            quantity: 1,
            // For guest users we store more info to show in cart without extra fetching
            productname: product.productname,
            price: product.price,
            image: `https://picsum.photos/seed/${product._id}/500/500`
        }));
    };

    useEffect(() => {
        dispatch(getProducts());
    }, [dispatch]);

    return (
        <div style={{ minHeight: '100vh' }}>
            {/* Product Grid */}
            <section style={{ padding: '4rem 5%' }}>
                {isLoading ? (
                    <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--primary)' }}>Loading inventory...</div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                        gap: '2.5rem'
                    }} className="shop-grid">
                        {products.length > 0 ? products.map((product, index) => (
                            <motion.div
                                key={product._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="shop-product-card"
                                style={{
                                    background: 'var(--bg-card)',
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    border: '1px solid var(--border)',
                                    position: 'relative'
                                }}
                            >
                                <Link to={`/product/${product._id}`} style={{ height: '320px', overflow: 'hidden', position: 'relative', display: 'block' }}>
                                    <img
                                        src={`https://picsum.photos/seed/${product._id}/500/500`}
                                        alt={product.productname}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        background: 'rgba(0,0,0,0.6)',
                                        padding: '0.5rem 1rem',
                                        borderRadius: '100px',
                                        fontSize: '0.8rem',
                                        fontWeight: 600,
                                        border: '1px solid rgba(255,255,255,0.1)'
                                    }}>
                                        {product.category || 'Gear'}
                                    </div>
                                </Link>
                                <div style={{ padding: '1.5rem' }}>
                                    <Link to={`/product/${product._id}`}>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{product.productname}</h3>
                                    </Link>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>₹{product.price.toLocaleString()}</span>
                                        <button
                                            style={{
                                                background: 'var(--primary)',
                                                color: '#000',
                                                padding: '0.75rem',
                                                borderRadius: '12px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}
                                            onClick={() => handleAddToCart(product)}
                                        >
                                            <ShoppingBag size={20} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )) : (
                            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '5rem', color: 'var(--text-muted)' }}>
                                No products found.
                            </div>
                        )}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Shop;
