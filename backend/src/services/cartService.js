const Cart = require('../models/cartModel');

const getCartByCustomerId = async (customerId) => {
    let cart = await Cart.findOne({ customerId }).populate('items.productId');
    if (!cart) {
        cart = await Cart.create({ customerId, items: [] });
    }
    return cart;
};

const addItemToCart = async (customerId, productId, quantity) => {
    let cart = await Cart.findOne({ customerId });
    if (!cart) {
        cart = await Cart.create({ customerId, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);

    if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
    } else {
        cart.items.push({ productId, quantity });
    }

    await cart.save();
    return cart.populate('items.productId');
};

const updateItemQuantity = async (customerId, productId, quantity) => {
    const cart = await Cart.findOne({ customerId });
    if (!cart) throw new Error('Cart not found');

    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);

    if (itemIndex > -1) {
        cart.items[itemIndex].quantity = quantity;
        await cart.save();
    } else {
        throw new Error('Item not found in cart');
    }

    return cart.populate('items.productId');
};

const removeItemFromCart = async (customerId, productId) => {
    const cart = await Cart.findOne({ customerId });
    if (!cart) throw new Error('Cart not found');

    cart.items = cart.items.filter(item => item.productId.toString() !== productId);

    await cart.save();
    return cart.populate('items.productId');
};

const clearCart = async (customerId) => {
    const cart = await Cart.findOne({ customerId });
    if (cart) {
        cart.items = [];
        await cart.save();
    }
    return cart;
};

module.exports = {
    getCartByCustomerId,
    addItemToCart,
    updateItemQuantity,
    removeItemFromCart,
    clearCart
};
