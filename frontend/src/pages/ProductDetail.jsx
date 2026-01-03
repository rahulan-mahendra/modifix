import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Star, ShieldCheck, Truck, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { getProduct, reset } from '../features/products/productSlice';
import { addToCart } from '../features/cart/cartSlice';

const ProductDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { product, isLoading, isError, message } = useSelector((state) => state.product);
    const { user } = useSelector((state) => state.auth);

    const onAddToCart = () => {
        if (!user) {
            navigate('/login?redirect=/product/' + id);
            return;
        }
        dispatch(addToCart({
            productId: product._id,
            name: product.productname, // Assuming product.productname is the correct field for name
            price: product.price,
            image: `https://picsum.photos/seed/${id}/500/500`, // Keeping the existing image logic for now
            quantity: 1
        }));
    };

    useEffect(() => {
        dispatch(getProduct(id));
        return () => {
            dispatch(reset());
        };
    }, [id, dispatch]);

    if (isLoading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', color: 'var(--primary)' }}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                >
                    <ShoppingBag size={40} />
                </motion.div>
            </div>
        );
    }

    if (isError) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', gap: '1rem' }}>
                <p style={{ color: 'var(--text-muted)' }}>{message || 'Error loading product.'}</p>
                <Link to="/shop" className="btn-primary">Back to Showroom</Link>
            </div>
        );
    }

    if (!product) return null;

    return (
        <div style={{ padding: '100px 5% 5rem', minHeight: '100vh' }}>
            <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '3rem', fontWeight: 600 }}>
                <ArrowLeft size={20} /> Back to Showroom
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '5rem', alignItems: 'start' }}>
                {/* Product Image */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ borderRadius: '32px', overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--bg-card)' }}
                >
                    <img
                        src={`https://picsum.photos/seed/${id}/800/800`}
                        alt={product.productname}
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                        <span style={{ color: 'var(--primary)', background: 'rgba(234, 179, 8, 0.1)', padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
                            {product.category || 'Premium Component'}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)' }}>
                            <Star size={16} fill="var(--primary)" />
                            <Star size={16} fill="var(--primary)" />
                            <Star size={16} fill="var(--primary)" />
                            <Star size={16} fill="var(--primary)" />
                            <Star size={16} fill="var(--primary)" />
                            <span style={{ marginLeft: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>(Verified)</span>
                        </div>
                    </div>

                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>{product.productname}</h1>
                    <p style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '2rem' }}>₹{product.price.toLocaleString()}</p>

                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '3rem' }}>
                        {product.description || 'No description available for this elite component. Each Modifix part is engineered for maximum performance and precision fitment.'}
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', marginBottom: '3rem' }}>
                        <div style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                            <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Availability</div>
                            <div style={{ fontWeight: 600, color: product.quantity > 0 ? '#4ade80' : '#ef4444' }}>
                                {product.quantity > 0 ? `${product.quantity} In Stock` : 'Out of Stock'}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '4rem' }}>
                        <button
                            className="btn-primary"
                            style={{ flex: 1, padding: '1.25rem', fontSize: '1.1rem' }}
                            disabled={product.quantity <= 0}
                            onClick={onAddToCart}
                        >
                            <ShoppingBag size={22} style={{ marginRight: '0.75rem' }} /> {product.quantity > 0 ? 'Add to Bag' : 'Out of Stock'}
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '3rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Truck color="var(--primary)" size={24} />
                            <div>
                                <div style={{ fontWeight: 600 }}>Elite Shipping</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Fast delivery globally for all custom parts.</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <ShieldCheck color="var(--primary)" size={24} />
                            <div>
                                <div style={{ fontWeight: 600 }}>Modifix Guarantee</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>100% precision fitment or your money back.</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetail;
