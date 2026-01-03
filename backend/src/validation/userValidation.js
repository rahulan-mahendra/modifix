const Joi = require('joi');

const createUserSchema = Joi.object({
    firstname: Joi.string().required().messages({ 'any.required': 'First name is required' }),
    lastname: Joi.string().required().messages({ 'any.required': 'Last name is required' }),
    email: Joi.string().email().required().messages({ 'any.required': 'Email is required', 'string.email': 'Invalid email format' }),
    password: Joi.string().min(6).required().messages({ 'string.min': 'Password must be at least 6 characters', 'any.required': 'Password is required' }),
    role: Joi.string().valid('Admin', 'Employee').required(), // Example roles
    active: Joi.boolean().default(true)
});

const updateUserSchema = Joi.object({
    id: Joi.string().required(),
    firstname: Joi.string().required(),
    lastname: Joi.string().required(),
    email: Joi.string().email().required(),
    role: Joi.string().valid('Admin', 'Employee').required(),
    active: Joi.boolean().required(),
    password: Joi.string().min(6).optional().allow('') // Optional password update
});

module.exports = {
    createUserSchema,
    updateUserSchema
};
