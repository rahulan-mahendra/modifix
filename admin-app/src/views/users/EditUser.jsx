import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { getUser, updateUser, reset } from '../../features/user/userSlice';
import Spinner from '../../components/Spinner';

const EditUser = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        password: '',
        role: 'Employee',
        active: true,
    });

    const { firstname, lastname, email, password, role, active } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user, isLoading, isError, isUpdated, message } = useSelector(
        (state) => state.user
    );

    // Fetch user data when component mounts or id changes
    useEffect(() => {
        dispatch(getUser(id));
    }, [dispatch, id]);

    // Populate form when user data is loaded
    useEffect(() => {
        if (user && user._id === id) {
            setFormData({
                firstname: user.firstname || '',
                lastname: user.lastname || '',
                email: user.email || '',
                password: '', // Don't show password
                role: user.role || 'Employee',
                active: user.active !== undefined ? user.active : true,
            });
        }
    }, [user, id]);

    // Handle error and success states
    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isUpdated) {
            toast.success('User Updated Successfully');
            navigate('/admin/users');
        }
    }, [isError, isUpdated, message, navigate]);

    // Cleanup only on unmount
    useEffect(() => {
        return () => {
            dispatch(reset());
        };
    }, [dispatch]);

    const onChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        const userData = {
            id,
            firstname,
            lastname,
            email,
            role,
            active,
        };
        if (password) {
            userData.password = password;
        }
        dispatch(updateUser(userData));
    };

    if (isLoading) {
        return <Spinner />;
    }

    return (
        <div className='py-4'>
            <div className='d-sm-flex align-items-center justify-content-between mb-5'>
                <div style={{ borderLeft: '4px solid #000', paddingLeft: '1.5rem' }}>
                    <h1 className='h3 mb-1 fw-bold text-black'>Edit User Details</h1>
                    <p className='text-muted small mb-0 font-monospace'>UPDATE_USER_ID: <span className='text-black fw-bold'>{id.substring(0, 8)}</span></p>
                </div>
                <Link to='/admin/users' className='btn btn-link text-black text-decoration-none small fw-bold pt-2'>
                    <i className='fas fa-arrow-left me-2'></i> BACK TO USERS
                </Link>
            </div>

            <div className='row justify-content-center'>
                <div className='col-lg-7'>
                    <div className='glass-card p-5' style={{ background: '#ffffff', border: '1px solid #e5e5e5' }}>
                        <form onSubmit={onSubmit}>
                            <div className='row'>
                                <div className='col-md-6'>
                                    <div className='form-group-modern'>
                                        <label className='form-label-modern' htmlFor='firstname'>First Name</label>
                                        <input
                                            type='text'
                                            className='form-control-modern'
                                            id='firstname'
                                            name='firstname'
                                            value={firstname}
                                            onChange={onChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='form-group-modern'>
                                        <label className='form-label-modern' htmlFor='lastname'>Last Name</label>
                                        <input
                                            type='text'
                                            className='form-control-modern'
                                            id='lastname'
                                            name='lastname'
                                            value={lastname}
                                            onChange={onChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className='form-group-modern'>
                                <label className='form-label-modern' htmlFor='email'>Email Address</label>
                                <input
                                    type='email'
                                    className='form-control-modern'
                                    id='email'
                                    name='email'
                                    value={email}
                                    onChange={onChange}
                                    required
                                />
                            </div>

                            <div className='form-group-modern'>
                                <label className='form-label-modern' htmlFor='password'>Reset Password</label>
                                <input
                                    type='password'
                                    className='form-control-modern'
                                    id='password'
                                    name='password'
                                    value={password}
                                    placeholder='Leave blank to keep current'
                                    onChange={onChange}
                                    minLength='6'
                                />
                            </div>

                            <div className='form-group-modern'>
                                <label className='form-label-modern' htmlFor='role'>Access Level</label>
                                <select
                                    className='form-control-modern'
                                    id='role'
                                    name='role'
                                    value={role}
                                    onChange={onChange}
                                >
                                    <option value='Employee'>Employee (Restricted Access)</option>
                                    <option value='Admin'>Administrator (Full Access)</option>
                                </select>
                            </div>

                            <div className='form-group-modern'>
                                <label className='form-label-modern'>Account Status</label>
                                <div className='d-flex align-items-center gap-3'>
                                    <label className='toggle-switch'>
                                        <input
                                            type='checkbox'
                                            name='active'
                                            checked={active}
                                            onChange={onChange}
                                        />
                                        <span className='toggle-slider'></span>
                                    </label>
                                    <span className='text-black small' style={{ fontFamily: 'DM Mono', fontSize: '0.8rem' }}>
                                        {active ? 'ACCOUNT_ACTIVE' : 'ACCOUNT_DISABLED'}
                                    </span>
                                </div>
                            </div>

                            <div className='mt-5 pt-4 border-top border-secondary border-opacity-10 d-flex gap-3'>
                                <button type='submit' className='btn-modern px-5 py-3 w-100'>
                                    UPDATE USER
                                </button>
                                <Link to='/admin/users' className='btn btn-outline-dark border-dark px-5 py-3 w-100 fw-bold text-uppercase d-flex align-items-center justify-content-center' style={{ borderRadius: '4px', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                                    CANCEL
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditUser;
