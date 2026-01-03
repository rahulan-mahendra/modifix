import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, MapPin, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOrderById } from '../features/order/orderSlice';

const OrderDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { currentOrder: order, loading } = useSelector((state) => state.order);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (user && id) {
            dispatch(fetchOrderById(id));
        }
    }, [dispatch, id, user]);

    const getStatusIcon = (status) => {
        const icons = {
            pending: <Clock size={24} color="#FFA500" />,
            confirmed: <CheckCircle size={24} color="#4169E1" />,
            processing: <Package size={24} color="#9370DB" />,
            shipped: <Truck size={24} color="#20B2AA" />,
            delivered: <CheckCircle size={24} color="#28A745" />,
            cancelled: <XCircle size={24} color="#DC3545" />
        };
        return icons[status] || <Clock size={24} />;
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

    const getStatusSteps = () => {
        const steps = [
            { status: 'pending', label: 'Pending' },
            { status: 'confirmed', label: 'Confirmed' },
            { status: 'processing', label: 'Processing' },
            { status: 'shipped', label: 'Shipped' },
            { status: 'delivered', label: 'Delivered' }
        ];

        if (order?.status === 'cancelled') {
            return [{ status: 'cancelled', label: 'Cancelled' }];
        }

        const currentIndex = steps.findIndex(s => s.status === order?.status);
        return steps.map((step, index) => ({
            ...step,
            completed: index <= currentIndex,
            active: index === currentIndex
        }));
    };

    if (loading || !order) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Loading order details...</div>
            </div>
        );
    }

    return (
        <div style={{ padding: '100px 5% 5rem', minHeight: '100vh' }}>
            <Link
                to="/orders"
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--text-main)',
                    textDecoration: 'none',
                    marginBottom: '2rem',
                    fontSize: '0.95rem'
                }}
            >
                <ArrowLeft size={18} /> Back to Orders
            </Link>

            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                Order <span style={{ color: 'var(--primary)' }}>Details</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>#{order.orderNumber}</p>

            {/* Order Status Timeline */}
            <div style={{
                background: 'var(--bg-card)',
                borderRadius: '20px',
                border: '1px solid var(--border)',
                padding: '2.5rem',
                marginBottom: '2rem'
            }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Order <span style={{ color: 'var(--primary)' }}>Status</span></h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
                    {getStatusSteps().map((step, index) => (
                        <div key={step.status} style={{ flex: 1, position: 'relative', zIndex: 2 }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    background: step.completed ? getStatusColor(step.status) : 'var(--bg-dark)',
                                    border: `2px solid ${step.completed ? getStatusColor(step.status) : 'var(--border)'}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '0.75rem',
                                    transition: 'all 0.3s ease'
                                }}>
                                    {step.completed && getStatusIcon(step.status)}
                                </div>
                                <div style={{
                                    fontSize: '0.85rem',
                                    fontWeight: step.active ? 600 : 400,
                                    color: step.completed ? 'var(--text-main)' : 'var(--text-dim)',
                                    textTransform: 'uppercase',
                                    textAlign: 'center'
                                }}>
                                    {step.label}
                                </div>
                            </div>
                            {index < getStatusSteps().length - 1 && (
                                <div style={{
                                    position: 'absolute',
                                    top: '25px',
                                    left: '50%',
                                    right: '-50%',
                                    height: '2px',
                                    background: step.completed && getStatusSteps()[index + 1]?.completed
                                        ? 'var(--primary)'
                                        : 'var(--border)',
                                    zIndex: 1
                                }} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem', alignItems: 'start' }}>
                {/* Order Items */}
                <div>
                    <div style={{
                        background: 'var(--bg-card)',
                        borderRadius: '20px',
                        border: '1px solid var(--border)',
                        padding: '2.5rem'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Order <span style={{ color: 'var(--primary)' }}>Items</span></h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {order.items.map((item, index) => (
                                <div key={index} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    paddingBottom: '1.5rem',
                                    borderBottom: index < order.items.length - 1 ? '1px solid var(--border)' : 'none'
                                }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                                            {item.productname}
                                        </div>
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                            Qty: {item.quantity} × ₹{item.price.toLocaleString()}
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>
                                        ₹{item.subtotal.toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Totals */}
                        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '2px solid var(--border)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                                <span>₹{order.subtotal.toLocaleString()}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Tax</span>
                                <span>₹{order.tax.toLocaleString()}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                                <span>₹{order.shippingCost.toLocaleString()}</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                paddingTop: '1.5rem',
                                borderTop: '2px solid var(--border)',
                                fontSize: '1.5rem',
                                fontWeight: 700
                            }}>
                                <span>Total</span>
                                <span style={{ color: 'var(--primary)' }}>₹{order.total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Shipping Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{
                        background: 'var(--bg-card)',
                        borderRadius: '20px',
                        border: '1px solid var(--border)',
                        padding: '2rem'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <MapPin size={20} color="var(--primary)" />
                            <h4 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Shipping Address</h4>
                        </div>
                        <div style={{ fontSize: '0.95rem', lineHeight: '1.8' }}>
                            <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
                                {order.shippingAddress.firstname} {order.shippingAddress.lastname}
                            </div>
                            <div>{order.shippingAddress.address}</div>
                            <div>{order.shippingAddress.city}, {order.shippingAddress.zipcode}</div>
                            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                                <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Email</div>
                                <div>{order.shippingAddress.email}</div>
                            </div>
                            <div style={{ marginTop: '0.75rem' }}>
                                <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Phone</div>
                                <div>{order.shippingAddress.mobile}</div>
                            </div>
                        </div>
                    </div>

                    <div style={{
                        background: 'var(--bg-card)',
                        borderRadius: '20px',
                        border: '1px solid var(--border)',
                        padding: '2rem'
                    }}>
                        <h4 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1.5rem' }}>Order Info</h4>
                        <div style={{ fontSize: '0.95rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Order Date</span>
                                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Order Number</span>
                                <span style={{ fontWeight: 600 }}>{order.orderNumber}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Status</span>
                                <span style={{
                                    fontWeight: 600,
                                    color: getStatusColor(order.status),
                                    textTransform: 'uppercase'
                                }}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetail;
