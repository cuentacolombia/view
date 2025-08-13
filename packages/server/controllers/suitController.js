const db = require('../db');

// @desc    Get all suits
// @route   GET /api/suits
// @access  Public
const getAllSuits = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM suits ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Get a single suit by ID
// @route   GET /api/suits/:id
// @access  Public
const getSuitById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM suits WHERE suit_id = $1', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Suit not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Create a new suit
// @route   POST /api/suits
// @access  Private/Admin
const createSuit = async (req, res) => {
  try {
    const { name, description, size, color, price_sale, price_rent_per_day, inventory_stock, image_url } = req.body;

    const { rows } = await db.query(
      'INSERT INTO suits (name, description, size, color, price_sale, price_rent_per_day, inventory_stock, image_url) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [name, description, size, color, price_sale, price_rent_per_day, inventory_stock, image_url]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Update a suit
// @route   PUT /api/suits/:id
// @access  Private/Admin
const updateSuit = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, size, color, price_sale, price_rent_per_day, inventory_stock, image_url } = req.body;

    const { rows } = await db.query(
      'UPDATE suits SET name = $1, description = $2, size = $3, color = $4, price_sale = $5, price_rent_per_day = $6, inventory_stock = $7, image_url = $8 WHERE suit_id = $9 RETURNING *',
      [name, description, size, color, price_sale, price_rent_per_day, inventory_stock, image_url, id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Suit not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Delete a suit
// @route   DELETE /api/suits/:id
// @access  Private/Admin
const deleteSuit = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('DELETE FROM suits WHERE suit_id = $1 RETURNING *', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ msg: 'Suit not found' });
    }

    res.json({ msg: 'Suit removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};


module.exports = {
  getAllSuits,
  getSuitById,
  createSuit,
  updateSuit,
  deleteSuit,
};
