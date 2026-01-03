import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import {
    getProduct,
    updateProduct,
    resetStatus
} from '../../features/product/productSlice';
import Spinner from '../../components/Spinner';

const EditProduct = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        productname: '',
        price: '',
        quantity: '',
    });

    const { productname, price, quantity } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { product, isLoading, isError, isUpdated, message } = useSelector(
        (state) => state.product
    );

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isUpdated) {
            toast.success('Product Updated Successfully');
            navigate('/admin/products');
        }

        if (!product || product._id !== id) {
            dispatch(getProduct(id));
        } else {
            setFormData({
                productname: product.productname || '',
                price: product.price || '',
                quantity: product.quantity || '',
            });
        }

        return () => {
            dispatch(resetStatus());
        };
    }, [isError, isUpdated, message, navigate, dispatch, id, product]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        const productData = {
            _id: id,
            productname,
            price: Number(price),
            quantity: Number(quantity),
        };
        dispatch(updateProduct(productData));
    };


    if (isLoading) {
        return <Spinner />;
    }

    return (
        <div className='py-4'>
            <div className='d-sm-flex align-items-center justify-content-between mb-5'>
                <div style={{ borderLeft: '4px solid #000', paddingLeft: '1.5rem' }}>
                    <h1 className='h3 mb-1 fw-bold text-black'>Edit Product</h1>
                    <p className='text-muted small mb-0 font-monospace'>UPDATE_ITEM_ID: <span className='text-black fw-bold'>{id.substring(0, 8)}</span></p>
                </div>
                <Link to='/admin/products' className='btn btn-link text-black text-decoration-none small fw-bold pt-2'>
                    <i className='fas fa-arrow-left me-2'></i> BACK TO INVENTORY
                </Link>
            </div>

            <div className='row justify-content-center'>
                <div className='col-lg-7'>
                    <div className='glass-card p-5' style={{ background: '#ffffff', border: '1px solid #e5e5e5' }}>
                        <form onSubmit={onSubmit}>
                            <div className='form-group-modern'>
                                <label className='form-label-modern' htmlFor='productname'>Display Name</label>
                                <input
                                    type='text'
                                    className='form-control-modern'
                                    id='productname'
                                    name='productname'
                                    value={productname}
                                    placeholder='e.g. Premium Mechanic Toolset'
                                    onChange={onChange}
                                    required
                                />
                            </div>

                            <div className='row'>
                                <div className='col-md-6'>
                                    <div className='form-group-modern'>
                                        <label className='form-label-modern' htmlFor='price'>Pricing (Rs.)</label>
                                        <input
                                            type='number'
                                            className='form-control-modern'
                                            id='price'
                                            name='price'
                                            value={price}
                                            placeholder='0.00'
                                            onChange={onChange}
                                            required
                                            min='0'
                                        />
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='form-group-modern'>
                                        <label className='form-label-modern' htmlFor='quantity'>Stock Quantity</label>
                                        <input
                                            type='number'
                                            className='form-control-modern'
                                            id='quantity'
                                            name='quantity'
                                            value={quantity}
                                            placeholder='Units in stock'
                                            onChange={onChange}
                                            required
                                            min='0'
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className='mt-5 pt-4 border-top border-secondary border-opacity-10 d-flex gap-3'>
                                <button type='submit' className='btn-modern px-5 py-3 w-100'>
                                    UPDATE PRODUCT
                                </button>
                                <Link to='/admin/products' className='btn btn-outline-dark border-dark px-5 py-3 w-100 fw-bold text-uppercase d-flex align-items-center justify-content-center' style={{ borderRadius: '4px', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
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

export default EditProduct;
