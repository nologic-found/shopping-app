var express = require('express');
var pool = require('../db/postgresPool');
var router = express.Router();

/* GET user profile. */
router.get('/', async function(req, res, next) {
  const userId = parseInt(req.query.userId, 10) || 1;
  try {
    // pool object enables issuing SQL queries
    const result = await pool.query(
      'SELECT user_id, name, email, phone FROM shopping_users WHERE user_id = $1',
      [userId]
    );
    res.json(result.rows[0] || {});
  } catch (err) {
    console.log("unable to query SELECT");
    next(err); // throw error
  }
});

/* UPDATE user profile. */
router.post('/', async function(req, res, next) {
  const userId = parseInt(req.body.userId, 10) || 1;
  const { name, email, phone } = req.body;
  try {
    const result = await pool.query(
      'UPDATE shopping_users SET name = $1, email = $2, phone = $3 WHERE user_id = $4 RETURNING user_id, name, email, phone',
      [name, email, phone || '', userId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.log("unable to query UPDATE");
    next(err); // throw error
  }
});

module.exports = router;
