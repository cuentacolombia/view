const db = require('../db');

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private (but public for now)
const createOrder = async (req, res) => {
  const { userId, items, totalPrice } = req.body;

  // Basic validation
  if (!userId || !items || items.length === 0 || !totalPrice) {
    return res.status(400).json({ msg: 'Please provide all required order information.' });
  }

  try {
    // In a real application, we would use a database transaction here
    // to ensure all or none of the queries succeed.
    // For simplicity, we will execute them sequentially.

    let createdOrder;

    for (const item of items) {
        const { suit_id, quantity } = item;

        // 1. Create the order in the orders table
        const orderQuery = await db.query(
            'INSERT INTO orders (user_id, suit_id, quantity, total_price, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [userId, suit_id, quantity, totalPrice, 'completed'] // Assuming total price is for the whole order
        );

        if (!createdOrder) {
            createdOrder = orderQuery.rows[0];
        }

        // 2. Update the inventory stock
        await db.query(
            'UPDATE suits SET inventory_stock = inventory_stock - $1 WHERE suit_id = $2',
            [quantity, suit_id]
        );
    }

    // In a real app, you would return info about all created order line items.
    // Here we return the first one as a confirmation.
    res.status(201).json({ msg: 'Order created successfully', order: createdOrder });

  } catch (err) {
    console.error(err.message);
    // If any query fails, we should ideally roll back the transaction.
    res.status(500).send('Server error');
  }
};

module.exports = {
  createOrder,
};
