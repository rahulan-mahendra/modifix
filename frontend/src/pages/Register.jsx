import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, MapPin, Building, Hash, ArrowRight } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { register, reset } from '../features/auth/authSlice';

const Register = () => {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        mobile: '',
        email: '',
        shippingaddress: '',
        city: '',
        zipcode: '',
        password: '',
    });

    const { firstname, lastname, mobile, email, shippingaddress, city, zipcode, password } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (isError) {
            console.error(message);
        }

        if (isSuccess || user) {
            navigate('/shop');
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
        dispatch(register(formData));
    };

    if (isLoading) {
        return <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>Loading...</div>;
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '600px',
                background: 'var(--bg-card)',
                padding: '3rem',
                borderRadius: '24px',
                border: '1px solid var(--border)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                margin: '2rem 0'
            }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem', textAlign: 'center' }}>Join the <span style={{ color: 'var(--primary)' }}>Elite</span></h2>
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '2.5rem' }}>Create your Modifix account</p>

                {isError && <p style={{ color: '#ef4444', textAlign: 'center', marginBottom: '1rem' }}>{message}</p>}

                <form onSubmit={onSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ position: 'relative' }}>
                        <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input
                            type="text"
                            name="firstname"
                            value={firstname}
                            placeholder="First Name"
                            onChange={onChange}
                            required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input
                            type="text"
                            name="lastname"
                            value={lastname}
                            placeholder="Last Name"
                            onChange={onChange}
                            required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ position: 'relative', gridColumn: 'span 2' }}>
                        <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input
                            type="email"
                            name="email"
                            value={email}
                            placeholder="Email Address"
                            onChange={onChange}
                            required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Phone style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input
                            type="text"
                            name="mobile"
                            value={mobile}
                            placeholder="Mobile Number"
                            onChange={onChange}
                            required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input
                            type="password"
                            name="password"
                            value={password}
                            placeholder="Password"
                            onChange={onChange}
                            required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Building style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input
                            type="text"
                            name="city"
                            value={city}
                            placeholder="City"
                            onChange={onChange}
                            required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Hash style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input
                            type="text"
                            name="zipcode"
                            value={zipcode}
                            placeholder="Zip Code"
                            onChange={onChange}
                            required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ position: 'relative', gridColumn: 'span 2' }}>
                        <MapPin style={{ position: 'absolute', left: '1rem', top: '2.2rem', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <textarea
                            name="shippingaddress"
                            value={shippingaddress}
                            placeholder="Shipping Address"
                            onChange={onChange}
                            required
                            style={{ ...inputStyle, height: '80px', paddingLeft: '3rem', paddingTop: '1rem', resize: 'none' }}
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ padding: '1rem', gridColumn: 'span 2', marginTop: '1rem' }}>
                        Create Account <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                    </button>
                </form>

                <p style={{ marginTop: '2.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Login</Link>
                </p>
            </div>
        </div>
    );
};

const inputStyle = {
    width: '100%',
    padding: '1rem 1rem 1rem 3rem',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    color: 'var(--text-main)',
    outline: 'none'
};

export default Register;
