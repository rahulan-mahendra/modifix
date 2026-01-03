const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');
const Customer = require('../models/customerModel');
const Product = require('../models/productModel');

// Create order from customer's cart
const createOrderFromCart = async (customerId) => {
    // Get customer's cart
    const cart = await Cart.findOne({ customerId }).populate('items.productId');

    if (!cart || cart.items.length === 0) {
        throw new Error('Cart is empty');
    }

    // Get customer details for shipping address
    const customer = await Customer.findById(customerId);
    if (!customer) {
        throw new Error('Customer not found');
    }

    // Prepare order items with product snapshots
    const orderItems = cart.items.map(item => {
        const product = item.productId;
        const subtotal = product.price * item.quantity;

        return {
            productId: product._id,
            productname: product.productname,
            price: product.price,
            quantity: item.quantity,
            subtotal: subtotal
        };
    });

    // Calculate totals
    const subtotal = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
    const tax = 0; // Can be calculated based on business logic
    const shippingCost = 0; // Can be calculated based on business logic
    const total = subtotal + tax + shippingCost;

    // Create shipping address from customer data
    const shippingAddress = {
        firstname: customer.firstname,
        lastname: customer.lastname,
        mobile: customer.mobile,
        email: customer.email,
        address: customer.shippingaddress,
        city: customer.city,
        zipcode: customer.zipcode
    };

    // Create order
    const order = await Order.create({
        customerId,
        items: orderItems,
        subtotal,
        tax,
        shippingCost,
        total,
        shippingAddress,
        status: 'pending'
    });

    // Clear the cart
    cart.items = [];
    await cart.save();

    return order;
};

// Get all orders (admin)
const getAllOrders = async () => {
    const orders = await Order.find()
        .populate('customerId', 'firstname lastname email')
        .sort({ createdAt: -1 });
    return orders;
};

// Get orders by customer
const getOrdersByCustomer = async (customerId) => {
    const orders = await Order.find({ customerId })
        .populate('items.productId', 'productname')
        .sort({ createdAt: -1 });
    return orders;
};

// Get single order by ID
const getOrderById = async (orderId) => {
    const order = await Order.findById(orderId)
        .populate('customerId', 'firstname lastname email mobile')
        .populate('items.productId', 'productname');

    if (!order) {
        throw new Error('Order not found');
    }

    return order;
};

// Update order status
const updateOrderStatus = async (orderId, newStatus) => {
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(newStatus)) {
        throw new Error('Invalid order status');
    }

    const order = await Order.findByIdAndUpdate(
        orderId,
        { status: newStatus },
        { new: true, runValidators: true }
    ).populate('customerId', 'firstname lastname email');

    if (!order) {
        throw new Error('Order not found');
    }

    return order;
};

module.exports = {
    createOrderFromCart,
    getAllOrders,
    getOrdersByCustomer,
    getOrderById,
    updateOrderStatus
};
