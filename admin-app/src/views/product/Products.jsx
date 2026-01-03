import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { getProducts, deleteProduct, resetStatus } from '../../features/product/productSlice';
import Spinner from '../../components/Spinner';

const Products = () => {
    const dispatch = useDispatch();

    const { products, isLoading, isError, isDeleted, message } = useSelector(
        (state) => state.product
    );

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isDeleted) {
            toast.success('Product Deleted Successfully');
            dispatch(resetStatus());
        }

        dispatch(getProducts());
    }, [dispatch, isError, isDeleted, message]);

    const onDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            dispatch(deleteProduct(id));
        }
    };

    return (
        <div className='py-4'>
            <div className='d-flex align-items-center justify-content-between mb-5'>
                <div style={{ borderLeft: '4px solid #000', paddingLeft: '1.5rem' }}>
                    <h1 className='h3 mb-1 fw-bold text-black'>Product Inventory</h1>
                    <p className='text-muted small mb-0 font-monospace'>MANAGE_INVENTORY_SYSTEM_V.1.0</p>
                </div>
                <Link
                    to='/admin/products/new'
                    className='btn-modern text-decoration-none px-4 py-2'
                >
                    <i className='fas fa-plus me-2 mr-2'></i> ADD PRODUCT
                </Link>
            </div>

            <div className='table-responsive mt-2'>
                <table className='table table-modern align-middle mb-0'>
                    <thead>
                        <tr>
                            <th className='py-3'>Product Name</th>
                            <th className='py-3'>Pricing</th>
                            <th className='py-3 text-center'>Stock Status</th>
                            <th className='py-3 text-end'>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products && products.length > 0 ? (
                            products.map((product) => (
                                <tr key={product._id}>
                                    <td>
                                        <div className='text-uppercase'>{product.productname}</div>
                                    </td>
                                    <td className='text-end'>
                                        <span>Rs. {product.price}</span>
                                    </td>
                                    <td className='text-center'>
                                        <span>
                                            {product.quantity > 0 ? `QUANTITY: ${product.quantity}` : 'OUT_OF_STOCK'}
                                        </span>
                                    </td>
                                    <td className='text-end'>
                                        <Link
                                            to={`/admin/products/edit/${product._id}`}
                                            className='btn btn-sm btn-link text-black p-0 me-3'
                                            style={{ fontSize: '0.75rem', textDecoration: 'none', fontWeight: '500' }}
                                        >
                                            [EDIT]
                                        </Link>
                                        <button
                                            className='btn btn-sm btn-link text-black p-0 opacity-50'
                                            style={{ fontSize: '0.75rem', textDecoration: 'none', fontWeight: '500' }}
                                            onClick={() => onDelete(product._id)}
                                        >
                                            [DELETE]
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan='4' className='text-center py-5 text-muted small opacity-50'>
                                    <i className='fas fa-inbox d-block fs-3 mb-3'></i>
                                    No products found in the database.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Products;
