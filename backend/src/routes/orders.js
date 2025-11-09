const express = require('express');
const pool = require('../config/database');
const { authenticateAdmin } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Get all orders (admin only)
router.get('/', authenticateAdmin, async (req, res) => {
  try {
    const ordersResult = await pool.query(
      'SELECT * FROM orders ORDER BY timestamp DESC'
    );

    const orders = await Promise.all(
      ordersResult.rows.map(async (order) => {
        const itemsResult = await pool.query(
          `SELECT oi.*, mi.name, mi.image 
           FROM order_items oi 
           JOIN menu_items mi ON oi.menu_item_id = mi.id 
           WHERE oi.order_id = $1`,
          [order.id]
        );

        return {
          ...order,
          items: itemsResult.rows.map(item => ({
            id: item.menu_item_id,
            name: item.name,
            image: item.image,
            price: parseFloat(item.price),
            quantity: item.quantity
          }))
        };
      })
    );

    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Create new order
router.post('/',
  [
    body('customerName').trim().notEmpty(),
    body('orderType').isIn(['home', 'table']),
    body('items').isArray({ min: 1 }),
    body('total').isFloat({ min: 0 })
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      const { customerName, orderType, tableNumber, items, total } = req.body;
      const orderId = Date.now().toString();

      // Insert order
      const orderResult = await client.query(
        'INSERT INTO orders (id, customer_name, order_type, table_number, total, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [orderId, customerName, orderType, tableNumber || null, total, 'pending']
      );

      // Insert order items
      for (const item of items) {
        await client.query(
          'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES ($1, $2, $3, $4)',
          [orderId, item.id, item.quantity, item.price]
        );
      }

      await client.query('COMMIT');

      // Fetch complete order with items
      const itemsResult = await pool.query(
        `SELECT oi.*, mi.name, mi.image 
         FROM order_items oi 
         JOIN menu_items mi ON oi.menu_item_id = mi.id 
         WHERE oi.order_id = $1`,
        [orderId]
      );

      const newOrder = {
        ...orderResult.rows[0],
        items: itemsResult.rows.map(item => ({
          id: item.menu_item_id,
          name: item.name,
          image: item.image,
          price: parseFloat(item.price),
          quantity: item.quantity
        }))
      };

      res.status(201).json(newOrder);
    } catch (error) {
      await client.query('ROLLBACK');
      console.error('Error creating order:', error);
      res.status(500).json({ error: 'Failed to create order' });
    } finally {
      client.release();
    }
  }
);

// Update order status (admin only)
router.patch('/:id/status', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const result = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

// Delete order (admin only)
router.delete('/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM orders WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    console.error('Error deleting order:', error);
    res.status(500).json({ error: 'Failed to delete order' });
  }
});

module.exports = router;
