const cartService = require('../services/cartService');
const asyncHandler = require('express-async-handler');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = asyncHandler(async (req, res) => {
    const customerId = req.user._id;
    const cart = await cartService.getCartByCustomerId(customerId);
    res.status(200).json(cart);
});

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
const addToCart = asyncHandler(async (req, res) => {
    const customerId = req.user._id;
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
        res.status(400);
        throw new Error('Product ID and quantity are required');
    }

    const cart = await cartService.addItemToCart(customerId, productId, parseInt(quantity));
    res.status(200).json(cart);
});

// @desc    Update item quantity in cart
// @route   PUT /api/cart/update
// @access  Private
const updateQuantity = asyncHandler(async (req, res) => {
    const customerId = req.user._id;
    const { productId, quantity } = req.body;

    if (!productId || quantity === undefined) {
        res.status(400);
        throw new Error('Product ID and quantity are required');
    }

    const cart = await cartService.updateItemQuantity(customerId, productId, parseInt(quantity));
    res.status(200).json(cart);
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:productId
// @access  Private
const removeFromCart = asyncHandler(async (req, res) => {
    const customerId = req.user._id;
    const { productId } = req.params;

    if (!productId) {
        res.status(400);
        throw new Error('Product ID is required');
    }

    const cart = await cartService.removeItemFromCart(customerId, productId);
    res.status(200).json(cart);
});

// @desc    Clear cart
// @route   DELETE /api/cart/clear
// @access  Private
const clearCart = asyncHandler(async (req, res) => {
    const customerId = req.user._id;
    const cart = await cartService.clearCart(customerId);
    res.status(200).json({ message: 'Cart cleared', cart });
});

module.exports = {
    getCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
};
