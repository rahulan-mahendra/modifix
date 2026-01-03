const orderService = require('../services/orderService');
const asyncHandler = require('express-async-handler');

// @desc    Get all orders (Admin)
// @route   GET /api/admin/orders
// @access  Private/Admin
const getAllOrders = asyncHandler(async (req, res) => {
    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
});

// @desc    Get single order by ID (Admin)
// @route   GET /api/admin/orders/:id
// @access  Private/Admin
const getOrderById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const order = await orderService.getOrderById(id);
    res.status(200).json(order);
});

// @desc    Update order status (Admin)
// @route   PATCH /api/admin/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
        res.status(400);
        throw new Error('Status is required');
    }

    const order = await orderService.updateOrderStatus(id, status);
    res.status(200).json(order);
});

module.exports = {
    getAllOrders,
    getOrderById,
    updateOrderStatus
};
