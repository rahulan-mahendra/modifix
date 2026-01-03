const express = require('express');
const router = express.Router();
const {
    getAllOrders,
    getOrderById,
    updateOrderStatus
} = require('../controllers/adminOrderController');
const { protect } = require('../middleware/authMiddleware');

// All routes are protected (admin only)
router.use(protect);

router.get('/', getAllOrders);
router.get('/:id', getOrderById);
router.patch('/:id/status', updateOrderStatus);

module.exports = router;
