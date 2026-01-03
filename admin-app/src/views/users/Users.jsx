import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getUsers } from '../../features/user/userSlice';
import Spinner from '../../components/Spinner';

const Users = () => {
    const dispatch = useDispatch();

    const { users, isLoading } = useSelector(
        (state) => state.user
    );

    useEffect(() => {
        dispatch(getUsers());
    }, [dispatch]);

    return (
        <div className='py-4'>
            <div className='d-flex align-items-center justify-content-between mb-5'>
                <div style={{ borderLeft: '4px solid #000', paddingLeft: '1.5rem' }}>
                    <h1 className='h3 mb-1 fw-bold text-black'>User Management</h1>
                    <p className='text-muted small mb-0 font-monospace'>ADMIN_ACCESS_CONTROL_v1.0</p>
                </div>
                <Link
                    to='new'
                    className='btn-modern text-decoration-none px-4 py-2'
                >
                    <i className='fas fa-user-plus me-2 mr-2'></i> ADD USER
                </Link>
            </div>

            <div className='table-responsive mt-2'>
                <table className='table table-modern align-middle mb-0'>
                    <thead>
                        <tr>
                            <th className='py-3'>Account Holder</th>
                            <th className='py-3'>Email Information</th>
                            <th className='py-3 text-center'>Access Level</th>
                            <th className='py-3 text-end'>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users && users.length > 0 ? (
                            users.map((user) => (
                                <tr key={user._id}>
                                    <td>
                                        <div className='text-uppercase'>{user.firstname} {user.lastname}</div>
                                    </td>
                                    <td>
                                        <div>{user.email.toLowerCase()}</div>
                                    </td>
                                    <td className='text-center'>
                                        <span className='text-uppercase'>
                                            ROLE:{user.role.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className='text-end'>
                                        <Link
                                            to={`/admin/users/edit/${user._id}`}
                                            className='btn btn-sm btn-link text-black p-0 fw-bold'
                                            style={{ fontSize: '0.75rem', textDecoration: 'none', fontWeight: '500' }}
                                        >
                                            [EDIT_ACCESS]
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan='4' className='text-center py-5 text-muted small opacity-50'>
                                    <i className='fas fa-users-slash d-block fs-3 mb-3'></i>
                                    No administrative users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Users;
