const express = require('express');
const router = express.Router();
const {
  checkAvailability,
  createRental,
} = require('../controllers/rentalController');

// @route   GET /api/rentals/availability/:suit_id
// @desc    Check if a suit is available for a date range
// @access  Public
router.get('/availability/:suit_id', checkAvailability);

// @route   POST /api/rentals
// @desc    Create a new rental
// @access  Private (for now, public)
router.post('/', createRental);


module.exports = router;
