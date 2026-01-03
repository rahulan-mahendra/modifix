const userService = require('../services/userService');
const asyncHandler = require('express-async-handler'); // Use async handler to catch errors from service

// Get all users
const getAllUsers = asyncHandler(async (req, res) => {
    const users = await userService.getAllUsers();
    res.json(users);
});

// Get One user
const getOneUser = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const user = await userService.getOneUser(id);
    res.status(200).json(user);
});

// Create new user
// Validation is handled by middleware before reaching here
const createNewUser = asyncHandler(async (req, res) => {
    const newUser = await userService.createNewUser(req.body);
    res.status(201).json({ message: `New user ${newUser.firstname} ${newUser.lastname} created` });
});

// Update a user
const updateUser = asyncHandler(async (req, res) => {
    const updatedUser = await userService.updateUser(req.body);
    res.json({ message: `${updatedUser.firstname} ${updatedUser.lastname} updated` });
});

// Delete a user
const deleteUser = asyncHandler(async (req, res) => {
    const { id } = req.body;
    if (!id) {
        return res.status(400).json({ message: 'User ID Required' });
    }
    const deletedUser = await userService.deleteUser(id);
    res.json({ message: `Username ${deletedUser.firstname} ${deletedUser.lastname} with ID ${deletedUser._id} deleted` });
});

module.exports = {
    getAllUsers,
    getOneUser,
    createNewUser,
    updateUser,
    deleteUser
};
