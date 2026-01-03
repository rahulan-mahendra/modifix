import React from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart, getCart } from '../features/cart/cartSlice';
import { createOrder, resetOrderState } from '../features/order/orderSlice';

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cartItems } = useSelector((state) => state.cart);
    const { loading: orderLoading, success, error } = useSelector((state) => state.order);

    React.useEffect(() => {
        if (success) {
            // Fetch cart to get the updated (cleared) cart from backend
            // The backend clears the cart after successfully creating the order
            dispatch(getCart());
            // Navigate to orders page
            navigate('/orders');
            // Reset order state
            dispatch(resetOrderState());
        }
    }, [success, dispatch, navigate]);

    React.useEffect(() => {
        if (error) {
            alert(`Order creation failed: ${error}`);
            dispatch(resetOrderState());
        }
    }, [error, dispatch]);

    const onUpdateQuantity = (productId, quantity) => {
        if (quantity < 1) return;
        dispatch(updateQuantity({ productId, quantity }));
    };

    const onRemoveItem = (productId) => {
        dispatch(removeFromCart(productId));
    };

    const handleCheckout = () => {
        console.log('Checkout clicked');
        console.log('Cart items:', cartItems);
        if (cartItems.length === 0) {
            alert('Your cart is empty');
            return;
        }
        console.log('Dispatching createOrder...');
        dispatch(createOrder());
    };

    const total = cartItems.reduce((acc, item) => {
        const price = item.productId?.price || item.price || 0;
        return acc + (price * item.quantity);
    }, 0);

    if (cartItems.length === 0) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '5%' }}>
                <ShoppingBag size={80} color="var(--text-dim)" style={{ marginBottom: '2rem' }} />
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your bag is <span style={{ color: 'var(--primary)' }}>empty</span></h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Time to add some performance to your build.</p>
                <Link to="/shop" className="btn-primary">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div style={{ padding: '100px 5% 5rem', minHeight: '100vh' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '3rem' }}>Your <span style={{ color: 'var(--primary)' }}>Bag</span></h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '4rem', alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {cartItems.map((item) => {
                        const product = item.productId || {};
                        const itemId = product._id || item.productId;
                        const name = product.productname || item.productname || 'Product';
                        const price = product.price || item.price || 0;
                        const image = product.images?.[0] || item.image || 'https://picsum.photos/seed/modifix/200/200';

                        return (
                            <div key={itemId} style={{
                                display: 'flex',
                                gap: '2rem',
                                padding: '1.5rem',
                                background: 'var(--bg-card)',
                                borderRadius: '20px',
                                border: '1px solid var(--border)'
                            }}>
                                <img src={image} alt={name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '12px' }} />
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                        <h3 style={{ fontSize: '1.2rem' }}>{name}</h3>
                                        <button
                                            style={{ color: 'var(--text-dim)', cursor: 'pointer', background: 'none', border: 'none' }}
                                            onClick={() => onRemoveItem(itemId)}
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '100px' }}>
                                            <button
                                                style={{ color: 'var(--text-main)', cursor: 'pointer', background: 'none', border: 'none' }}
                                                onClick={() => onUpdateQuantity(itemId, item.quantity - 1)}
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span style={{ fontWeight: 600 }}>{item.quantity}</span>
                                            <button
                                                style={{ color: 'var(--text-main)', cursor: 'pointer', background: 'none', border: 'none' }}
                                                onClick={() => onUpdateQuantity(itemId, item.quantity + 1)}
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--primary)' }}>₹{price.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '24px', border: '1px solid var(--border)', position: 'sticky', top: '100px' }}>
                    <h4 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Order <span style={{ color: 'var(--primary)' }}>Summary</span></h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                            <span>₹{total.toLocaleString()}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                            <span style={{ color: 'var(--primary)' }}>Calculated at checkout</span>
                        </div>
                        <div style={{ height: '1px', background: 'var(--border)', margin: '1rem 0' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 700 }}>
                            <span>Total</span>
                            <span>₹{total.toLocaleString()}</span>
                        </div>
                    </div>
                    <button
                        className="btn-primary"
                        style={{ width: '100%', padding: '1.25rem' }}
                        onClick={handleCheckout}
                        disabled={orderLoading || cartItems.length === 0}
                    >
                        {orderLoading ? 'Processing...' : 'Checkout Now'} {!orderLoading && <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
