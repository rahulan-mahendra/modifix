const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

// Helper to throw errors that the error handler middleware can catch
// Ideally we would have a custom AppError class, but for now we'll throw objects or Error
const throwError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    throw error;
};

const getAllUsers = async () => {
    const users = await User.find().select('-password');
    return users;
};

const getOneUser = async (id) => {
    const user = await User.findById(id).select('-password');
    if (!user) {
        throwError('User not found', 404);
    }
    return user;
};

const createNewUser = async (userData) => {
    const { firstname, lastname, email, password, role } = userData;

    // Duplicate check
    const duplicate = await User.findOne({ email });
    if (duplicate) {
        throwError('User already exists', 409);
    }

    // Hash password
    const hashedPwd = await bcrypt.hash(password, 10);

    const userObject = { firstname, lastname, email, password: hashedPwd, role };
    const user = await User.create(userObject);

    if (!user) {
        throwError('Invalid user data received', 400);
    }
    return user;
};

const updateUser = async (userData) => {
    const { id, firstname, lastname, email, password, role, active } = userData;

    const user = await User.findById(id);
    if (!user) {
        throwError('User not found', 404);
    }

    // Duplicate check
    const duplicate = await User.findOne({ email });
    if (duplicate && duplicate.id !== id) {
        throwError('Duplicate user email', 409);
    }

    user.firstname = firstname;
    user.lastname = lastname;
    user.email = email;
    user.role = role;
    user.active = active;

    if (password) {
        user.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await user.save();
    return updatedUser;
};

const deleteUser = async (id) => {
    const user = await User.findById(id);
    if (!user) {
        throwError('User not found', 404);
    }
    await user.deleteOne();
    return user;
};

module.exports = {
    getAllUsers,
    getOneUser,
    createNewUser,
    updateUser,
    deleteUser
};
