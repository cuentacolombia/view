const express = require('express');
const router = express.Router();
const {
  getAllSuits,
  getSuitById,
  createSuit,
  updateSuit,
  deleteSuit,
} = require('../controllers/suitController');

// I will add middleware here later to protect admin routes
// const { protect, admin } = require('../middleware/authMiddleware');

// Public routes
router.route('/').get(getAllSuits);
router.route('/:id').get(getSuitById);

// Admin routes
// For now, these are public for ease of testing.
// I will add `protect` and `admin` middleware later.
router.route('/').post(createSuit);
router.route('/:id').put(updateSuit).delete(deleteSuit);

module.exports = router;
