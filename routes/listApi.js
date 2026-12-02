var express = require('express');
var pool = require('../db/postgresPool');
var router = express.Router();

// Display all shopping lists and their owners
router.get('/api/lists', async function(req, res, next) {
  try {
    // pool object enables issuing SQL queries
    const result = await pool.query(`
      SELECT sl.list_id, sl.list_name, u.user_id, u.name AS user_name
      FROM shopping_lists sl
      JOIN shopping_users u ON sl.user_id = u.user_id
      ORDER BY sl.list_id
    `);
    res.json(result.rows);
  } catch (err) {
    console.log("listApi.js: sql error");
    next(err); // throw error
  }
});

// Display the shopping list items
router.get('/api/items', async function(req, res, next) {
  const listId = parseInt(req.query.listId, 10) || 1;
  try {
    const result = await pool.query(
      'SELECT * FROM shopping_items WHERE list_id = $1 ORDER BY item_id',
      [listId]
    );
    res.json(result.rows);
  } catch (err) {
    console.log("listApi.js: sql error");
    next(err); // throw error
  }
});

// Add a new item
router.post('/items', async function(req, res, next) {
  const name = (req.body.name || '').trim();
  const quantity = parseInt(req.body.quantity, 10) || 1;
  const listId = parseInt(req.body.listId, 10) || 1;
  if (!name) {
    return res.status(400).json({ error: 'Item name is required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO shopping_items (list_id, item_name, quantity) VALUES ($1, $2, $3) RETURNING *',
      [listId, name, quantity]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log("unable to query INSERT");
    next(err); // throw error
  }
});

// Mark an item as bought or unbought
router.post('/items/:id/toggle', async function(req, res, next) {
  const id = parseInt(req.params.id, 10);
  try {
    const result = await pool.query(
      'UPDATE shopping_items SET is_purchased = NOT is_purchased WHERE item_id = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.log("unable to query UPDATE");
    next(err); // throw error
  }
});

// Delete an item
router.post('/items/:id/delete', async function(req, res, next) {
  const id = parseInt(req.params.id, 10);
  try {
    await pool.query('DELETE FROM shopping_items WHERE item_id = $1', [id]);
    res.json({ deleted: true });
  } catch (err) {
    console.log("unable to query DELETE");
    next(err); // throw error
  }
});

module.exports = router;
