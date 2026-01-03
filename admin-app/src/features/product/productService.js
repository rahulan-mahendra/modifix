import axiosInstance from '../../api/axiosConfig';

const API_URL = 'products/';

// Get All Products action
const getAllProducts = async () => {
    const response = await axiosInstance.get(API_URL);
    return response.data;
};

// Get One Product action
const getOneProduct = async (id) => {
    const response = await axiosInstance.get(API_URL + 'getOne/' + id);
    return response.data;
};

// Create New Product action
const createProduct = async (data) => {
    const response = await axiosInstance.post(API_URL + 'create', data);
    return response.data;
};

// Update Product action
const updateProduct = async (data) => {
    const response = await axiosInstance.patch(API_URL + 'update', data);
    return response.data;
};

// Delete Product action
const deleteProduct = async (id) => {
    const response = await axiosInstance.delete(API_URL + 'delete/' + id);
    return response.data;
};

const productService = {
    getAllProducts,
    getOneProduct,
    createProduct,
    updateProduct,
    deleteProduct,
};

export default productService;
