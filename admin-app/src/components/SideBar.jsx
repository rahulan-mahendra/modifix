import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const SideBar = () => {
    const { user } = useSelector((state) => state.auth);
    const location = useLocation();
    const isAdmin = user && user.role === 'Admin';

    const menuItems = [
        { path: '/admin', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
    ];

    if (isAdmin) {
        menuItems.push({ path: '/admin/users', icon: 'fas fa-users', label: 'Users' });
    }

    menuItems.push({ path: '/admin/products', icon: 'fas fa-boxes', label: 'Products' });
    menuItems.push({ path: '/admin/orders', icon: 'fas fa-box', label: 'Orders' });

    return (
        <aside className='sidebar-modern'>
            <div className='mb-5 ps-2'>
                <Link
                    className='text-decoration-none d-flex align-items-center'
                    to='/admin'
                >
                    <div className='bg-black p-2 me-3 d-flex align-items-center justify-content-center' style={{ width: '32px', height: '32px' }}>
                        <i className="fas fa-tools text-white small"></i>
                    </div>
                    <span className='fs-5 fw-bold text-black tracking-widest'>MODIFIX</span>
                </Link>
            </div>

            <nav>
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-link-modern ${location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path)) ? 'active' : ''}`}
                    >
                        <i className={item.icon}></i>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
};

export default SideBar;
