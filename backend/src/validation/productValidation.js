const Joi = require('joi');

const createProductSchema = Joi.object({
    productname: Joi.string().required().messages({ 'any.required': 'Product name is required' }),
    price: Joi.number().required().min(0).messages({ 'any.required': 'Price is required', 'number.min': 'Price must be positive' }),
    quantity: Joi.number().required().min(0).messages({ 'any.required': 'Quantity is required' })
});

const updateProductSchema = Joi.object({
    _id: Joi.string().required(),
    productname: Joi.string().required(),
    price: Joi.number().required().min(0),
    quantity: Joi.number().required().min(0)
});

module.exports = {
    createProductSchema,
    updateProductSchema
};
