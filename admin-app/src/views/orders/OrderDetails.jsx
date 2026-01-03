import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getOrderById, updateOrderStatus } from '../../api/orderApi';
import Spinner from '../../components/Spinner';

const OrderDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [newStatus, setNewStatus] = useState('');

    useEffect(() => {
        fetchOrder();
    }, [id]);

    const fetchOrder = async () => {
        try {
            setIsLoading(true);
            const data = await getOrderById(id);
            setOrder(data);
            setNewStatus(data.status);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to fetch order');
            navigate('/admin/orders');
        } finally {
            setIsLoading(false);
        }
    };

    const handleStatusUpdate = async () => {
        if (newStatus === order.status) {
            toast.info('Status unchanged');
            return;
        }

        try {
            await updateOrderStatus(id, newStatus);
            toast.success('Order status updated successfully');
            fetchOrder();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update status');
        }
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
        return colors[status] || '#000';
    };

    if (isLoading || !order) {
        return <Spinner />;
    }

    return (
        <div className='py-4'>
            <div className='mb-4'>
                <Link
                    to='/admin/orders'
                    className='btn btn-sm btn-link text-black p-0 mb-3'
                    style={{ fontSize: '0.75rem', textDecoration: 'none', fontWeight: '500' }}
                >
                    ← BACK TO ORDERS
                </Link>
                <div style={{ borderLeft: '4px solid #000', paddingLeft: '1.5rem' }}>
                    <h1 className='h3 mb-1 fw-bold text-black'>Order Details</h1>
                    <p className='text-muted small mb-0 font-monospace'>ORDER_ID: {order.orderNumber}</p>
                </div>
            </div>

            <div className='row g-4'>
                {/* Order Summary */}
                <div className='col-md-8'>
                    <div className='card border-0 shadow-sm mb-4'>
                        <div className='card-body p-4'>
                            <h5 className='fw-bold mb-4'>ORDER SUMMARY</h5>
                            <div className='row mb-3'>
                                <div className='col-6'>
                                    <div className='text-muted small mb-1'>ORDER NUMBER</div>
                                    <div className='fw-bold'>{order.orderNumber}</div>
                                </div>
                                <div className='col-6'>
                                    <div className='text-muted small mb-1'>ORDER DATE</div>
                                    <div>{new Date(order.createdAt).toLocaleString()}</div>
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-6'>
                                    <div className='text-muted small mb-1'>STATUS</div>
                                    <div
                                        className='text-uppercase fw-bold'
                                        style={{ color: getStatusColor(order.status) }}
                                    >
                                        {order.status}
                                    </div>
                                </div>
                                <div className='col-6'>
                                    <div className='text-muted small mb-1'>TOTAL AMOUNT</div>
                                    <div className='fw-bold'>Rs. {order.total.toLocaleString()}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className='card border-0 shadow-sm'>
                        <div className='card-body p-4'>
                            <h5 className='fw-bold mb-4'>ORDER ITEMS</h5>
                            <div className='table-responsive'>
                                <table className='table table-modern align-middle mb-0'>
                                    <thead>
                                        <tr>
                                            <th className='py-3'>Product</th>
                                            <th className='py-3 text-end'>Price</th>
                                            <th className='py-3 text-center'>Quantity</th>
                                            <th className='py-3 text-end'>Subtotal</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {order.items.map((item, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <div className='text-uppercase'>{item.productname}</div>
                                                </td>
                                                <td className='text-end'>Rs. {item.price.toLocaleString()}</td>
                                                <td className='text-center'>{item.quantity}</td>
                                                <td className='text-end fw-bold'>Rs. {item.subtotal.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot>
                                        <tr style={{ borderTop: '2px solid #000' }}>
                                            <td colSpan='3' className='text-end fw-bold py-3'>SUBTOTAL</td>
                                            <td className='text-end fw-bold py-3'>Rs. {order.subtotal.toLocaleString()}</td>
                                        </tr>
                                        <tr>
                                            <td colSpan='3' className='text-end'>Tax</td>
                                            <td className='text-end'>Rs. {order.tax.toLocaleString()}</td>
                                        </tr>
                                        <tr>
                                            <td colSpan='3' className='text-end'>Shipping</td>
                                            <td className='text-end'>Rs. {order.shippingCost.toLocaleString()}</td>
                                        </tr>
                                        <tr style={{ borderTop: '2px solid #000' }}>
                                            <td colSpan='3' className='text-end fw-bold py-3'>TOTAL</td>
                                            <td className='text-end fw-bold py-3'>Rs. {order.total.toLocaleString()}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Customer & Shipping Info */}
                <div className='col-md-4'>
                    <div className='card border-0 shadow-sm mb-4'>
                        <div className='card-body p-4'>
                            <h5 className='fw-bold mb-4'>CUSTOMER INFORMATION</h5>
                            <div className='mb-3'>
                                <div className='text-muted small mb-1'>NAME</div>
                                <div className='fw-bold'>
                                    {order.shippingAddress.firstname} {order.shippingAddress.lastname}
                                </div>
                            </div>
                            <div className='mb-3'>
                                <div className='text-muted small mb-1'>EMAIL</div>
                                <div>{order.shippingAddress.email}</div>
                            </div>
                            <div className='mb-3'>
                                <div className='text-muted small mb-1'>MOBILE</div>
                                <div>{order.shippingAddress.mobile}</div>
                            </div>
                        </div>
                    </div>

                    <div className='card border-0 shadow-sm mb-4'>
                        <div className='card-body p-4'>
                            <h5 className='fw-bold mb-4'>SHIPPING ADDRESS</h5>
                            <div className='mb-3'>
                                <div className='text-muted small mb-1'>ADDRESS</div>
                                <div>{order.shippingAddress.address}</div>
                            </div>
                            <div className='row mb-3'>
                                <div className='col-6'>
                                    <div className='text-muted small mb-1'>CITY</div>
                                    <div>{order.shippingAddress.city}</div>
                                </div>
                                <div className='col-6'>
                                    <div className='text-muted small mb-1'>ZIP CODE</div>
                                    <div>{order.shippingAddress.zipcode}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Status Update */}
                    <div className='card border-0 shadow-sm'>
                        <div className='card-body p-4'>
                            <h5 className='fw-bold mb-4'>UPDATE STATUS</h5>
                            <div className='mb-3'>
                                <label className='form-label small text-muted'>NEW STATUS</label>
                                <select
                                    className='form-select'
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                >
                                    <option value='pending'>PENDING</option>
                                    <option value='confirmed'>CONFIRMED</option>
                                    <option value='processing'>PROCESSING</option>
                                    <option value='shipped'>SHIPPED</option>
                                    <option value='delivered'>DELIVERED</option>
                                    <option value='cancelled'>CANCELLED</option>
                                </select>
                            </div>
                            <button
                                className='btn-modern w-100'
                                onClick={handleStatusUpdate}
                                disabled={newStatus === order.status}
                            >
                                UPDATE STATUS
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;
