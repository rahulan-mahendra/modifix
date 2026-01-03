import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMyOrders } from '../features/order/orderSlice';

const Orders = () => {
    const dispatch = useDispatch();
    const { orders, loading } = useSelector((state) => state.order);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (user) {
            dispatch(fetchMyOrders());
        }
    }, [dispatch, user]);

    const getStatusIcon = (status) => {
        const icons = {
            pending: <Clock size={20} color="#FFA500" />,
            confirmed: <CheckCircle size={20} color="#4169E1" />,
            processing: <Package size={20} color="#9370DB" />,
            shipped: <Truck size={20} color="#20B2AA" />,
            delivered: <CheckCircle size={20} color="#28A745" />,
            cancelled: <XCircle size={20} color="#DC3545" />
        };
        return icons[status] || <Clock size={20} />;
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: '#FFA500',
            confirmed: '#4169E1',
            processing: '#9370DB',
            shipped: '#20B2AA',
            delivered: '#28A745',
            cancelled: '#DC3545'
        };
        return colors[status] || '#FFA500';
    };

    if (loading) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Loading orders...</div>
            </div>
        );
    }

    if (!user) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '5%' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Please <span style={{ color: 'var(--primary)' }}>login</span></h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>You need to be logged in to view your orders.</p>
                <Link to="/login" className="btn-primary">Login</Link>
            </div>
        );
    }

    if (!orders || orders.length === 0) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '5%' }}>
                <Package size={80} color="var(--text-dim)" style={{ marginBottom: '2rem' }} />
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>No orders <span style={{ color: 'var(--primary)' }}>yet</span></h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Time to build something awesome.</p>
                <Link to="/shop" className="btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div style={{ padding: '100px 5% 5rem', minHeight: '100vh' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '3rem' }}>My <span style={{ color: 'var(--primary)' }}>Orders</span></h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {orders.map((order, index) => (
                    <Link
                        key={order._id || `order-${index}`}
                        to={`/order/${order._id}`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <div style={{
                            background: 'var(--bg-card)',
                            borderRadius: '20px',
                            border: '1px solid var(--border)',
                            padding: '2rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                            className='order-card'
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
                                <div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                                        Order #{order.orderNumber || 'N/A'}
                                    </div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                                        ₹{(order.total || 0).toLocaleString()}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    {getStatusIcon(order.status)}
                                    <span
                                        style={{
                                            fontSize: '0.9rem',
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            color: getStatusColor(order.status)
                                        }}
                                    >
                                        {order.status || 'pending'}
                                    </span>
                                </div>
                            </div>

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                gap: '1.5rem',
                                paddingTop: '1.5rem',
                                borderTop: '1px solid var(--border)'
                            }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase' }}>
                                        Order Date
                                    </div>
                                    <div style={{ fontSize: '0.9rem' }}>
                                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase' }}>
                                        Items
                                    </div>
                                    <div style={{ fontSize: '0.9rem' }}>
                                        {(order.items?.length || 0)} {(order.items?.length || 0) === 1 ? 'item' : 'items'}
                                    </div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase' }}>
                                        Shipping To
                                    </div>
                                    <div style={{ fontSize: '0.9rem' }}>
                                        {order.shippingAddress?.city || 'N/A'}, {order.shippingAddress?.zipcode || 'N/A'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <style>{`
                .order-card:hover {
                    transform: translateY(-2px);
                    border-color: var(--primary);
                    box-shadow: 0 10px 30px rgba(0, 255, 128, 0.1);
                }
            `}</style>
        </div>
    );
};

export default Orders;
