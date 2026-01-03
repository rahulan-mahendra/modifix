import api from './api';

const API_URL = '/products';

const getAllProducts = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

const getProduct = async (id) => {
    const response = await api.get(`${API_URL}/getOne/${id}`);
    return response.data;
};

const productService = {
    getAllProducts,
    getProduct,
};

export default productService;
