const customerService = require('../services/customerService');
const asyncHandler = require('express-async-handler');

// Register new customer
const registerUser = asyncHandler(async (req, res) => {
    const customerData = await customerService.registerUser(req.body);
    res.status(201).json(customerData);
});

// Authenticate a customer
const loginUser = asyncHandler(async (req, res) => {
    const customerData = await customerService.loginUser(req.body);
    res.json(customerData);
});

// Get customer data
const getOneCustomer = asyncHandler(async (req, res) => {
    // Logic from previous refactor: use ID from path or from token (req.user)
    let id = req.params.id;
    if (!id && req.user) {
        id = req.user.id;
    }
    const customer = await customerService.getOneCustomer(id);
    res.status(200).json(customer);
});

module.exports = {
    registerUser,
    loginUser,
    getOneCustomer,
};
