import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getOrders } from '../../api/orderApi';
import Spinner from '../../components/Spinner';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setIsLoading(true);
            const data = await getOrders();
            setOrders(data);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to fetch orders');
        } finally {
            setIsLoading(false);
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

    const filteredOrders = filter === 'all'
        ? orders
        : orders.filter(order => order.status === filter);

    if (isLoading) {
        return <Spinner />;
    }

    return (
        <div className='py-4'>
            <div className='d-flex align-items-center justify-content-between mb-5'>
                <div style={{ borderLeft: '4px solid #000', paddingLeft: '1.5rem' }}>
                    <h1 className='h3 mb-1 fw-bold text-black'>Order Management</h1>
                    <p className='text-muted small mb-0 font-monospace'>ORDER_TRACKING_SYSTEM_V.1.0</p>
                </div>
                <div className='d-flex align-items-center gap-2'>
                    <span className='small text-muted me-2'>FILTER:</span>
                    <select
                        className='form-select form-select-sm'
                        style={{ width: 'auto', fontSize: '0.75rem', fontWeight: '500' }}
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value='all'>ALL</option>
                        <option value='pending'>PENDING</option>
                        <option value='confirmed'>CONFIRMED</option>
                        <option value='processing'>PROCESSING</option>
                        <option value='shipped'>SHIPPED</option>
                        <option value='delivered'>DELIVERED</option>
                        <option value='cancelled'>CANCELLED</option>
                    </select>
                </div>
            </div>

            <div className='table-responsive mt-2'>
                <table className='table table-modern align-middle mb-0'>
                    <thead>
                        <tr>
                            <th className='py-3'>Order Number</th>
                            <th className='py-3'>Customer</th>
                            <th className='py-3'>Date</th>
                            <th className='py-3 text-end'>Total</th>
                            <th className='py-3 text-center'>Status</th>
                            <th className='py-3 text-end'>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders && filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <tr key={order._id}>
                                    <td>
                                        <div className='text-uppercase fw-bold'>{order.orderNumber}</div>
                                    </td>
                                    <td>
                                        <div>{order.customerId?.firstname} {order.customerId?.lastname}</div>
                                        <div className='text-muted small'>{order.customerId?.email}</div>
                                    </td>
                                    <td>
                                        <div>{new Date(order.createdAt).toLocaleDateString()}</div>
                                        <div className='text-muted small'>{new Date(order.createdAt).toLocaleTimeString()}</div>
                                    </td>
                                    <td className='text-end'>
                                        <span className='fw-bold'>Rs. {order.total.toLocaleString()}</span>
                                    </td>
                                    <td className='text-center'>
                                        <span
                                            className='text-uppercase small fw-bold'
                                            style={{ color: getStatusColor(order.status) }}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className='text-end'>
                                        <Link
                                            to={`/admin/orders/${order._id}`}
                                            className='btn btn-sm btn-link text-black p-0'
                                            style={{ fontSize: '0.75rem', textDecoration: 'none', fontWeight: '500' }}
                                        >
                                            [VIEW]
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan='6' className='text-center py-5 text-muted small opacity-50'>
                                    <i className='fas fa-inbox d-block fs-3 mb-3'></i>
                                    No orders found in the system.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
