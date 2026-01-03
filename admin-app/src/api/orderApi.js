import axiosInstance from './axiosConfig';

// Get all orders
export const getOrders = async () => {
    const response = await axiosInstance.get('/api/admin/orders');
    return response.data;
};

// Get single order by ID
export const getOrderById = async (id) => {
    const response = await axiosInstance.get(`/api/admin/orders/${id}`);
    return response.data;
};

// Update order status
export const updateOrderStatus = async (id, status) => {
    const response = await axiosInstance.patch(`/api/admin/orders/${id}/status`, { status });
    return response.data;
};
