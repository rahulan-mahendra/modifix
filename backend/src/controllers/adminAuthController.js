const adminService = require('../services/adminService');
const asyncHandler = require('express-async-handler');

// Authenticate a user
const loginUser = asyncHandler(async (req, res) => {
    const userData = await adminService.loginUser(req.body);
    res.json(userData);
});

// Get user data
const getMe = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
});

module.exports = {
    loginUser,
    getMe,
};
