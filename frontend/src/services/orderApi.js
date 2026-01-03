import axios from 'axios';

const API_URL = import.meta.env.VITE_API_BASE_URL;

// Create order from cart
export const createOrder = async (token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
    const response = await axios.post(`${API_URL}/api/orders`, {}, config);
    return response.data;
};

// Get my orders
export const getMyOrders = async (token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
    const response = await axios.get(`${API_URL}/api/orders`, config);
    return response.data;
};

// Get order by ID
export const getOrderById = async (id, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
    const response = await axios.get(`${API_URL}/api/orders/${id}`, config);
    return response.data;
};
