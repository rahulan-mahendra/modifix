const Product = require('../models/productModel');

const throwError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    throw error;
};

const getAllProducts = async () => {
    const products = await Product.find();
    return products;
};

const getOneProduct = async (id) => {
    const product = await Product.findById(id).exec();
    if (!product) {
        throwError('Product not found', 404);
    }
    return product;
};

const createNewProduct = async (productData) => {
    const { productname, price, quantity } = productData;

    // Optional: check for duplicate product name if desired
    // const duplicate = await Product.findOne({ productname });
    // if (duplicate) throwError('Product already exists', 409);

    const product = await Product.create({ productname, price, quantity });

    if (!product) {
        throwError('Invalid data received', 400);
    }
    return product;
};

const updateProduct = async (productData) => {
    const { _id, productname, price, quantity } = productData;

    const product = await Product.findById(_id);
    if (!product) {
        throwError('Product not found', 404);
    }

    product.productname = productname;
    product.price = price;
    product.quantity = quantity;

    const updatedProduct = await product.save();
    return updatedProduct;
};

const deleteProduct = async (id) => {
    const product = await Product.findById(id);
    if (!product) {
        throwError('Product not found', 404);
    }
    await product.deleteOne();
    return product;
};

module.exports = {
    getAllProducts,
    getOneProduct,
    createNewProduct,
    updateProduct,
    deleteProduct
};
