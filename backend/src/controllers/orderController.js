const orderService = require('../services/orderService');
const asyncHandler = require('express-async-handler');

// @desc    Create order from cart
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
    const customerId = req.user._id;

    const order = await orderService.createOrderFromCart(customerId);
    res.status(201).json(order);
});

// @desc    Get customer's orders
// @route   GET /api/orders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
    const customerId = req.user._id;
    const orders = await orderService.getOrdersByCustomer(customerId);
    res.status(200).json(orders);
});

// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const order = await orderService.getOrderById(id);

    // Ensure customer can only view their own orders
    if (order.customerId._id.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to view this order');
    }

    res.status(200).json(order);
});

module.exports = {
    createOrder,
    getMyOrders,
    getOrderById
};
