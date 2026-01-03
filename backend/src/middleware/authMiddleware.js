const jwt = require('jsonwebtoken')
const asyncHandler = require('express-async-handler')
const User = require('../models/userModel')

const protect = asyncHandler(async (req, res, next) => {
    let token

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1]

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            // Get user from the token
            let user = await User.findById(decoded.id).select('-password')
            if (!user) {
                const Customer = require('../models/customerModel')
                user = await Customer.findById(decoded.id).select('-password')
            }
            req.user = user

            if (!req.user) {
                res.status(401).json({
                    message: "Not authorized"
                })
                throw new Error('Not authorized')
            }

            next()
        } catch (error) {
            console.log(error)
            res.status(401).json({
                message: "Not authorized"
            })
            throw new Error('Not authorized')
        }
    }

    if (!token) {
        res.status(401).json({ message: "Not authorized" })
        throw new Error('Not authorized, no token')
    }
})

const authAdmin = asyncHandler(async (req, res, next) => {
    let token

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1]

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            // Get user from the token
            const user = await User.findById(decoded.id).select('-password')
            req.user = user

            if (user.role != 'Admin') {
                res.status(401).json({
                    message: "Not authorized"
                })
            } else {
                next()
            }
        } catch (error) {
            console.log(error)
            res.status(401).json({
                message: "Not authorized"
            })
            throw new Error('Not authorized')
        }
    }

    if (!token) {
        res.status(401).json({ message: "Not authorized" })
        throw new Error('Not authorized, no token')
    }
})

module.exports = { protect, authAdmin }
