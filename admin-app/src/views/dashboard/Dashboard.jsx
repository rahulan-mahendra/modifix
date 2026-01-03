import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getProducts } from '../../features/product/productSlice';
import { getUsers } from '../../features/user/userSlice';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.product);
    const { users } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(getProducts());
        dispatch(getUsers());
    }, [dispatch]);

    const stats = [
        { label: 'Total Products', value: products?.length || 0, icon: 'fas fa-boxes', color: 'var(--primary)' },
        { label: 'Active Users', value: users?.length || 0, icon: 'fas fa-users', color: 'var(--secondary)' },
        { label: 'Revenue', value: 'Rs. 1,278.00', icon: 'fas fa-wallet', color: '#10b981' },
        { label: 'Pending Orders', value: '5', icon: 'fas fa-clock', color: '#f59e0b' },
    ];

    return (
        <div className='py-4'>
            <div className='mb-5'>
                <h1 className='h3 mb-2 fw-bold text-white'>Dashboard Overview</h1>
                <p className='text-muted small'>Real-time insights and system status.</p>
            </div>

            <div className='row g-4 mb-5'>
                {stats.map((stat, index) => (
                    <div className='col-md-3' key={index}>
                        <div className='stat-card'>
                            <div className='d-flex justify-content-between align-items-start mb-4'>
                                <div className='p-3 rounded-0 bg-white border border-secondary shadow-sm'>
                                    <i className={`${stat.icon} fs-4 text-black`}></i>
                                </div>
                                <div className='text-end'>
                                    <div className='text-muted small fw-bold mb-1 truncate text-uppercase tracking-widest' style={{ fontSize: '0.65rem' }}>{stat.label}</div>
                                    <div className='h3 mb-0 fw-bold text-black'>{stat.value}</div>
                                </div>
                            </div>
                            <div className='progress' style={{ height: '2px', background: '#e5e5e5' }}>
                                <div className='progress-bar' role='progressbar' style={{ width: '70%', background: '#000000' }}></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className='row g-4'>
                <div className='col-lg-8'>
                    <div className='glass-card p-4 border-0 shadow-none' style={{ minHeight: '400px', background: '#ffffff', border: '1px solid #e5e5e5' }}>
                        <div className='d-flex align-items-center justify-content-between mb-5'>
                            <h5 className='mb-0 fw-bold text-black'>Recent Performance</h5>
                            <button className='btn btn-sm btn-outline-secondary border-0 opacity-50'><i className='fas fa-ellipsis-v'></i></button>
                        </div>
                        <div className='d-flex flex-column align-items-center justify-content-center h-100 opacity-25'>
                            <i className='fas fa-chart-line fs-1 mb-3 text-black'></i>
                            <span className='small text-black'>Analytics visualization coming soon</span>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4'>
                    <div className='glass-card p-4 border-0 shadow-none' style={{ minHeight: '400px', background: '#ffffff', border: '1px solid #e5e5e5' }}>
                        <h5 className='mb-5 fw-bold text-black'>Top Products</h5>
                        <div className='d-flex flex-column gap-4'>
                            {[1, 2, 3].map(i => (
                                <div key={i} className='d-flex align-items-center justify-content-between'>
                                    <div className='d-flex align-items-center'>
                                        <div className='p-2 bg-light border border-secondary rounded-0 me-3 mr-3'><i className='fas fa-box small text-black'></i></div>
                                        <span className='small fw-bold text-black'>Sample Product {i}</span>
                                    </div>
                                    <span className='badge bg-black text-white rounded-0 px-2' style={{ fontSize: '0.6rem' }}>12 sold</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
