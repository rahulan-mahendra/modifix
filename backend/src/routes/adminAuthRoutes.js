const express = require('express')
const router = express.Router()
const {
    loginUser,
    getMe,
} = require('../controllers/adminAuthController')
const { protect } = require('../middleware/authMiddleware')
const validateRequest = require('../middleware/validateRequest')
const { loginSchema } = require('../validation/authValidation')

router.get('/me', protect, getMe)
router.post('/login', validateRequest(loginSchema), loginUser)

module.exports = router
