const express = require('express')
const router = express.Router()
const {
    registerUser,
    loginUser,
    getOneCustomer,
} = require('../controllers/customerAuthController')
const { protect } = require('../middleware/authMiddleware')
const validateRequest = require('../middleware/validateRequest')
const { registerUserSchema, loginSchema } = require('../validation/authValidation')

router.get('/me', protect, getOneCustomer)
router.post('/login', validateRequest(loginSchema), loginUser)
router.post('/register', validateRequest(registerUserSchema), registerUser)

module.exports = router
