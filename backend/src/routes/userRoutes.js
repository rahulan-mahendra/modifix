const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, authAdmin } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { createUserSchema, updateUserSchema } = require('../validation/userValidation');

router.route('/')
    .get(protect, authAdmin, userController.getAllUsers);

router.route('/getOne/:id')
    .get(protect, authAdmin, userController.getOneUser);

router.route('/create')
    .post(protect, authAdmin, validateRequest(createUserSchema), userController.createNewUser);

router.route('/update')
    .patch(protect, authAdmin, validateRequest(updateUserSchema), userController.updateUser);

router.route('/delete')
    .delete(protect, authAdmin, userController.deleteUser); // Ideally validation for ID in body too, but simple check in controller exists

module.exports = router;
