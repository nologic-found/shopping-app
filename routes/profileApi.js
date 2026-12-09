var express = require('express');
var pool = require('../db/postgresPool');
var router = express.Router();

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
}

/* GET logged-in user profile. */
router.get('/', requireAuth, async function(req, res, next) {
  try {
    // pool object enables issuing SQL queries
    const result = await pool.query(
      'SELECT id, username, fullname, prefer, email, phone FROM users WHERE id = $1',
      [req.user.id]
    );
    res.json(result.rows[0] || {});
  } catch (err) {
    console.log("unable to query SELECT");
    next(err); // throw error
  }
});

/* UPDATE logged-in user profile. */
router.post('/', requireAuth, async function(req, res, next) {
  const { fullname, prefer, email, phone } = req.body;
  try {
    const result = await pool.query(
      'UPDATE users SET fullname = $1, prefer = $2, email = $3, phone = $4 WHERE id = $5 RETURNING id, username, fullname, prefer, email, phone',
      [fullname || '', prefer || '', email || '', phone || '', req.user.id]
    );
    const updated = result.rows[0];
    if (updated) {
      req.user.fullname = updated.fullname;
      req.user.prefer = updated.prefer;
    }
    res.json(updated);
  } catch (err) {
    console.log("unable to query UPDATE");
    next(err); // throw error
  }
});

module.exports = router;
