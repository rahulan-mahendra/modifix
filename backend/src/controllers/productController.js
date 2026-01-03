const productService = require('../services/productService');
const asyncHandler = require('express-async-handler');

// Get all products
const getAllProducts = asyncHandler(async (req, res) => {
    const products = await productService.getAllProducts();
    res.json(products);
});

// Get One product
const getOneProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const product = await productService.getOneProduct(id);
    res.status(200).json(product);
});

// Create new product
const createNewProduct = asyncHandler(async (req, res) => {
    const product = await productService.createNewProduct(req.body);
    res.status(201).json({ message: `New product, ${product.productname} created` });
});

// Update a product
const updateProduct = asyncHandler(async (req, res) => {
    const updatedProduct = await productService.updateProduct(req.body);
    res.json({ message: `Product ${updatedProduct.productname} updated` });
});

// Delete a product
const deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: 'Product ID Required' });
    }
    const deletedProduct = await productService.deleteProduct(id);
    res.json({ message: `Product ${deletedProduct.productname} deleted` });
});

module.exports = {
    getAllProducts,
    getOneProduct,
    createNewProduct,
    updateProduct,
    deleteProduct
};
