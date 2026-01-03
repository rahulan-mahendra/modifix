const Customer = require('../models/customerModel');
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

const registerUser = async (customerData) => {
    const { firstname, lastname, mobile, email, shippingaddress, city, zipcode, password } = customerData;

    const customerExists = await Customer.findOne({ email });
    if (customerExists) {
        throwError('User already exists', 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const customer = await Customer.create({
        firstname, lastname, mobile, email, shippingaddress, city, zipcode,
        password: hashedPassword
    });

    if (customer) {
        return {
            _id: customer.id,
            firstname: customer.firstname,
            lastname: customer.lastname,
            email: customer.email,
            token: generateToken(customer._id),
            // ... include other fields if needed for frontend state
        };
    } else {
        throwError('Invalid customer data', 400);
    }
};

const loginUser = async (loginData) => {
    const { email, password } = loginData;

    const customer = await Customer.findOne({ email });

    if (!customer) {
        throwError('Invalid credentials', 401);
    }

    if (!customer.active) {
        throwError('User is not active. Please contact your system administrator', 401);
    }

    if (await bcrypt.compare(password, customer.password)) {
        return {
            _id: customer.id,
            firstname: customer.firstname,
            lastname: customer.lastname,
            mobile: customer.mobile,
            email: customer.email,
            shippingaddress: customer.shippingaddress,
            city: customer.city,
            zipcode: customer.zipcode,
            token: generateToken(customer._id),
        };
    } else {
        throwError('Invalid credentials', 401);
    }
};

const getOneCustomer = async (id) => {
    const customer = await Customer.findById(id).select('-password');
    if (!customer) {
        throwError('User not found', 400);
    }
    return customer;
};

module.exports = {
    registerUser,
    loginUser,
    getOneCustomer
};
