const db = require('../db');

// @desc    Check rental availability for a suit
// @route   GET /api/rentals/availability/:suit_id
// @access  Public
const checkAvailability = async (req, res) => {
  const { suit_id } = req.params;
  const { start_date, end_date } = req.query;

  if (!start_date || !end_date) {
    return res.status(400).json({ msg: 'Please provide start and end dates.' });
  }

  try {
    // The GIST constraint in PostgreSQL handles overlapping checks automatically on INSERT.
    // This endpoint is to proactively check for conflicts before attempting to book.
    const { rows } = await db.query(
      `SELECT rental_id FROM rentals
       WHERE suit_id = $1 AND daterange(start_date, end_date, '[]') && daterange($2, $3, '[]')`,
      [suit_id, start_date, end_date]
    );

    if (rows.length > 0) {
      // There is an overlapping rental
      return res.json({ isAvailable: false, msg: 'This suit is not available for the selected dates.' });
    }

    // We might also want to check total inventory vs. number of rentals, but for now, we assume 1 item per suit_id
    res.json({ isAvailable: true });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Create a new rental booking
// @route   POST /api/rentals
// @access  Private (but public for now)
const createRental = async (req, res) => {
  const { userId, suitId, startDate, endDate, totalPrice } = req.body;

  if (!userId || !suitId || !startDate || !endDate || !totalPrice) {
    return res.status(400).json({ msg: 'Please provide all required rental information.' });
  }

  try {
    const { rows } = await db.query(
      'INSERT INTO rentals (user_id, suit_id, start_date, end_date, total_price, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [userId, suitId, startDate, endDate, totalPrice, 'booked']
    );

    res.status(201).json({ msg: 'Rental booked successfully', rental: rows[0] });
  } catch (err) {
    // Check for the specific error code for constraint violation
    if (err.code === '23P01') { // exclusion_violation
      return res.status(409).json({ msg: 'Booking conflict: The selected dates are not available.' });
    }
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

module.exports = {
  checkAvailability,
  createRental,
};
