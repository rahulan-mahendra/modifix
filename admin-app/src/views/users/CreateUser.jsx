import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { createUser, reset } from '../../features/user/userSlice';
import Spinner from '../../components/Spinner';

const CreateUser = () => {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        password: '',
        role: 'Employee',
    });

    const { firstname, lastname, email, password, role } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { isLoading, isError, isAdded, message } = useSelector(
        (state) => state.user
    );

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isAdded) {
            toast.success('User Created Successfully');
            navigate('/admin/users');
        }

        return () => {
            dispatch(reset());
        };
    }, [isError, isAdded, message, navigate, dispatch]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        dispatch(createUser(formData));
    };

    if (isLoading) {
        return <Spinner />;
    }

    return (
        <div className='py-4'>
            <div className='d-sm-flex align-items-center justify-content-between mb-5'>
                <div style={{ borderLeft: '4px solid #000', paddingLeft: '1.5rem' }}>
                    <h1 className='h3 mb-1 fw-bold text-black'>Create New User</h1>
                    <p className='text-muted small mb-0 font-monospace'>USER_CREATION_SYSTEM_ENTRY</p>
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
                                            placeholder='e.g. John'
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
                                            placeholder='e.g. Doe'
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
                                    placeholder='john.doe@company.com'
                                    onChange={onChange}
                                    required
                                />
                            </div>

                            <div className='form-group-modern'>
                                <label className='form-label-modern' htmlFor='password'>Secure Password</label>
                                <input
                                    type='password'
                                    className='form-control-modern'
                                    id='password'
                                    name='password'
                                    value={password}
                                    placeholder='Minimum 6 characters'
                                    onChange={onChange}
                                    required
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

                            <div className='mt-5 pt-4 border-top border-secondary border-opacity-10 d-flex gap-3'>
                                <button type='submit' className='btn-modern px-5 py-3 w-100'>
                                    CREATE USER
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

export default CreateUser;
