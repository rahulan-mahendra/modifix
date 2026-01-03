import api from './api';

const API_URL = '/api/cart';

// Get user cart
const getCart = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

// Add item to cart
const addToCart = async (itemData) => {
    const response = await api.post(`${API_URL}/add`, itemData);
    return response.data;
};

// Update item quantity
const updateCartItem = async (itemData) => {
    const response = await api.put(`${API_URL}/update`, itemData);
    return response.data;
};

// Remove item from cart
const removeFromCart = async (productId) => {
    const response = await api.delete(`${API_URL}/remove/${productId}`);
    return response.data;
};

// Clear cart
const clearCart = async () => {
    const response = await api.delete(`${API_URL}/clear`);
    return response.data;
};

const cartService = {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
};

export default cartService;
