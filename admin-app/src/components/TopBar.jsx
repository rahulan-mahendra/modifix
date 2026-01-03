import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../features/auth/authSlice';

const TopBar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        navigate('/');
    };

    return (
        <nav className='navbar navbar-expand-lg px-4 pt-4 pb-0 mb-4 bg-transparent border-0'>
            <div className='container-fluid p-0'>
                <div className='ms-auto'>
                    <div className='glass-card px-4 py-2 d-flex align-items-center' style={{ background: '#ffffff', border: '1px solid #e5e5e5' }}>
                        <div className='d-flex align-items-center'>
                            <div className='bg-black p-2 d-flex align-items-center justify-content-center' style={{ width: '32px', height: '32px' }}>
                                <i className='fas fa-user text-white small'></i>
                            </div>
                            <div className='d-flex flex-column ms-3 me-4'>
                                <span className='fw-bold text-black small leading-none'>
                                    {user ? `${user.firstname} ${user.lastname}` : 'Administrator'}
                                </span>
                                <span className='text-muted' style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                    {user?.role || 'SYSTEM'}
                                </span>
                            </div>
                        </div>
                        <div className='vr mx-2' style={{ height: '24px', opacity: 0.1, backgroundColor: '#000' }}></div>
                        <button className='btn btn-link text-black text-decoration-none p-0 ps-3 small fw-bold d-flex align-items-center opacity-75 hover-opacity-100' onClick={onLogout}>
                            <i className='fas fa-power-off me-2'></i>
                            <span className='d-none d-sm-inline' style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }}>LOGOUT</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default TopBar;
