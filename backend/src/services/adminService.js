const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const throwError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    throw error;
};

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const loginUser = async (loginData) => {
    const { email, password } = loginData;

    const user = await User.findOne({ email });

    if (!user) {
        throwError('Invalid credentials', 401);
    }

    if (!user.active) {
        throwError('User is not active. Please contact your system administrator', 401);
    }

    if (await bcrypt.compare(password, user.password)) {
        return {
            _id: user.id,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        };
    } else {
        throwError('Invalid credentials', 401);
    }
};


module.exports = {
    loginUser
};
