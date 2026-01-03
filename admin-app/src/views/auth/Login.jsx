import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { login, reset } from '../../features/auth/authSlice';
import Spinner from '../../components/Spinner';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    
    const { email, password } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isSuccess || user) {
            navigate('/admin');
        }

        dispatch(reset());
    }, [user, isError, isSuccess, message, navigate, dispatch]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();

        const userData = {
            email,
            password,
        };

        dispatch(login(userData));
    };

    if (isLoading) {
        return <Spinner />;
    }

    return (
        <div className='min-vh-100 d-flex align-items-center justify-content-center' style={{
            background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.2), transparent), radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.2), transparent)'
        }}>
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-md-5'>
                        <div className='glass-card p-5'>
                            <div className='text-center mb-5'>
                                <div className='btn-modern d-inline-flex p-3 rounded-circle mb-4'>
                                    <i className="fas fa-tools text-white fs-4"></i>
                                </div>
                                <h2 className='fw-bold text-white mb-2'>Welcome Back</h2>
                                <p className='text-muted small'>Please enter your admin credentials</p>
                            </div>

                            <form onSubmit={onSubmit}>
                                <div className='mb-4'>
                                    <label className='form-label small opacity-50 fw-bold text-uppercase'>Email Address</label>
                                    <input
                                        type='email'
                                        className='form-control bg-dark bg-opacity-50 border-0 text-white p-3'
                                        id='email'
                                        name='email'
                                        value={email}
                                        placeholder='Email'
                                        onChange={onChange}
                                        style={{ borderRadius: '0.75rem' }}
                                    />
                                </div>
                                <div className='mb-5'>
                                    <div className='d-flex justify-content-between align-items-center mb-2'>
                                        <label className='form-label small opacity-50 fw-bold text-uppercase mb-0'>Password</label>
                                    </div>
                                    <input
                                        type='password'
                                        className='form-control bg-dark bg-opacity-50 border-0 text-white p-3'
                                        id='password'
                                        name='password'
                                        value={password}
                                        placeholder='••••••••'
                                        onChange={onChange}
                                        style={{ borderRadius: '0.75rem' }}
                                    />
                                </div>
                                <button
                                    type='submit'
                                    className='btn-modern w-100 py-3 text-uppercase fw-bold tracking-widest'
                                >
                                    Sign In
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
