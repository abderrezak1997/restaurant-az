const express = require('express');
const pool = require('../config/database');
const { authenticateAdmin } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Get all menu items
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM menu_items ORDER BY category, name'
    );

    // Group by category
    const menuItems = {
      pizzas: result.rows.filter(item => item.category === 'pizzas'),
      tacos: result.rows.filter(item => item.category === 'tacos')
    };

    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching menu:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
});

// Get menu items by category
router.get('/:category', async (req, res) => {
  try {
    const { category } = req.params;

    if (!['pizzas', 'tacos'].includes(category)) {
      return res.status(400).json({ error: 'Invalid category' });
    }

    const result = await pool.query(
      'SELECT * FROM menu_items WHERE category = $1 ORDER BY name',
      [category]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching menu category:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
});

// Add new menu item (admin only)
router.post('/',
  authenticateAdmin,
  [
    body('category').isIn(['pizzas', 'tacos']),
    body('name').trim().notEmpty(),
    body('description').trim().notEmpty(),
    body('price').isFloat({ min: 0 }),
    body('image').trim().notEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { category, name, description, price, image } = req.body;
      const id = `${category[0]}${Date.now()}`;

      const result = await pool.query(
        'INSERT INTO menu_items (id, category, name, description, price, image) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [id, category, name, description, price, image]
      );

      res.status(201).json(result.rows[0]);
    } catch (error) {
      console.error('Error adding menu item:', error);
      res.status(500).json({ error: 'Failed to add menu item' });
    }
  }
);

// Delete menu item (admin only)
router.delete('/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM menu_items WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json({ message: 'Menu item deleted successfully', item: result.rows[0] });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    res.status(500).json({ error: 'Failed to delete menu item' });
  }
});

module.exports = router;
