const Joi = require('joi');

const registerUserSchema = Joi.object({
    firstname: Joi.string().required(),
    lastname: Joi.string().required(),
    mobile: Joi.string().required(),
    email: Joi.string().email().required(),
    shippingaddress: Joi.string().required(),
    city: Joi.string().required(),
    zipcode: Joi.number().required(),
    password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Valid email is required',
        'any.required': 'Email is required'
    }),
    password: Joi.string().required().messages({
        'any.required': 'Password is required'
    })
});

module.exports = {
    registerUserSchema,
    loginSchema
};
