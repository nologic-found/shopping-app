const express = require('express');
const pool = require('../db/pool');
const router = express.Router();

router.get('/', async (req, res, next) => {
  const userId = parseInt(req.query.userId, 10) || 1;
  try {
    const result = await pool.query(
      'SELECT user_id, name, email, phone FROM shopping_users WHERE user_id = $1',
      [userId]
    );
    res.json(result.rows[0] || {});
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  const userId = parseInt(req.body.userId, 10) || 1;
  const { name, email, phone } = req.body;
  try {
    const result = await pool.query(
      'UPDATE shopping_users SET name = $1, email = $2, phone = $3 WHERE user_id = $4 RETURNING user_id, name, email, phone',
      [name, email, phone || '', userId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
