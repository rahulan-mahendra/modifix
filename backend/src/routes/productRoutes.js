const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, authAdmin } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { createProductSchema, updateProductSchema } = require('../validation/productValidation');

router.route('/')
    .get(productController.getAllProducts);

router.route('/getOne/:id')
    .get(productController.getOneProduct);

router.route('/create')
    .post(validateRequest(createProductSchema), productController.createNewProduct);

router.route('/update')
    .patch(validateRequest(updateProductSchema), productController.updateProduct);

router.route('/delete/:id')
    .delete(protect, authAdmin, productController.deleteProduct);

module.exports = router;
