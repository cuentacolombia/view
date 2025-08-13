const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/orderController');

// @route   POST /api/orders
// @desc    Create a new order
// @access  Private (for now, public)
router.route('/').post(createOrder);

module.exports = router;
