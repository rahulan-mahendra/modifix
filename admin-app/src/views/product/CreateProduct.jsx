import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { createProduct, resetStatus } from '../../features/product/productSlice';
import Spinner from '../../components/Spinner';

const CreateProduct = () => {
    const [formData, setFormData] = useState({
        productname: '',
        price: '',
        quantity: '',
    });

    const { productname, price, quantity } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { isLoading, isError, isAdded, message } = useSelector(
        (state) => state.product
    );

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isAdded) {
            toast.success('Product Created Successfully');
            navigate('/admin/products');
        }

        return () => {
            dispatch(resetStatus());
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
        const productData = {
            productname,
            price: Number(price),
            quantity: Number(quantity),
        };
        dispatch(createProduct(productData));
    };

    if (isLoading) {
        return <Spinner />;
    }

    return (
        <div className='py-4'>
            <div className='d-sm-flex align-items-center justify-content-between mb-5'>
                <div style={{ borderLeft: '4px solid #000', paddingLeft: '1.5rem' }}>
                    <h1 className='h3 mb-1 fw-bold text-black'>Create New Product</h1>
                    <p className='text-muted small mb-0 font-monospace'>PRODUCT_CREATION_MODULE</p>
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
                                        <div className='position-relative'>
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
                                    SAVE PRODUCT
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

export default CreateProduct;
