var express = require('express');
var pool = require('../db/postgresPool');
var router = express.Router();

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
}

// Display shopping lists belonging to the logged-in user
router.get('/api/lists', requireAuth, async function(req, res, next) {
  try {
    // pool object enables issuing SQL queries
    const result = await pool.query(`
      SELECT sl.list_id, sl.list_name, u.id AS user_id, u.username
      FROM shopping_lists sl
      JOIN users u ON sl.owner_id = u.id
      WHERE sl.owner_id = $1
      ORDER BY sl.list_id
    `, [req.user.id]);
    res.json(result.rows);
  } catch (err) {
    console.log("listApi.js: sql error");
    next(err); // throw error
  }
});

// Create a new named shopping list for the logged-in user
router.post('/api/lists', requireAuth, async function(req, res, next) {
  const listName = (req.body.listName || '').trim();
  if (!listName) {
    return res.status(400).json({ error: 'List name is required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO shopping_lists (owner_id, list_name) VALUES ($1, $2) RETURNING *',
      [req.user.id, listName]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log("unable to query INSERT list");
    next(err); // throw error
  }
});

// Rename an existing shopping list owned by the logged-in user
router.post('/api/lists/:id/rename', requireAuth, async function(req, res, next) {
  const listId = parseInt(req.params.id, 10);
  const listName = (req.body.listName || '').trim();
  if (!listName) {
    return res.status(400).json({ error: 'List name is required' });
  }
  try {
    const result = await pool.query(
      'UPDATE shopping_lists SET list_name = $1 WHERE list_id = $2 AND owner_id = $3 RETURNING *',
      [listName, listId, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'List not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.log("unable to query UPDATE list");
    next(err); // throw error
  }
});

// Display the shopping list items
router.get('/api/items', requireAuth, async function(req, res, next) {
  const listId = parseInt(req.query.listId, 10);
  if (!listId) {
    return res.json([]);
  }
  try {
    const result = await pool.query(`
      SELECT si.*
      FROM shopping_items si
      JOIN shopping_lists sl ON si.list_id = sl.list_id
      WHERE si.list_id = $1 AND sl.owner_id = $2
      ORDER BY si.item_id
    `, [listId, req.user.id]);
    res.json(result.rows);
  } catch (err) {
    console.log("listApi.js: sql error");
    next(err); // throw error
  }
});

// Add a new item
router.post('/items', requireAuth, async function(req, res, next) {
  const name = (req.body.name || '').trim();
  const quantity = parseInt(req.body.quantity, 10) || 1;
  const listId = parseInt(req.body.listId, 10);
  if (!name || !listId) {
    return res.status(400).json({ error: 'List and item name are required' });
  }
  try {
    const owned = await pool.query(
      'SELECT list_id FROM shopping_lists WHERE list_id = $1 AND owner_id = $2',
      [listId, req.user.id]
    );
    if (owned.rows.length === 0) {
      return res.status(404).json({ error: 'List not found' });
    }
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
router.post('/items/:id/toggle', requireAuth, async function(req, res, next) {
  const id = parseInt(req.params.id, 10);
  try {
    const result = await pool.query(`
      UPDATE shopping_items si
      SET is_purchased = NOT is_purchased
      FROM shopping_lists sl
      WHERE si.list_id = sl.list_id AND si.item_id = $1 AND sl.owner_id = $2
      RETURNING si.*
    `, [id, req.user.id]);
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
router.post('/items/:id/delete', requireAuth, async function(req, res, next) {
  const id = parseInt(req.params.id, 10);
  try {
    await pool.query(`
      DELETE FROM shopping_items si
      USING shopping_lists sl
      WHERE si.list_id = sl.list_id AND si.item_id = $1 AND sl.owner_id = $2
    `, [id, req.user.id]);
    res.json({ deleted: true });
  } catch (err) {
    console.log("unable to query DELETE");
    next(err); // throw error
  }
});

module.exports = router;
