// Connect to process.env.DATABASE_URL when your app initializes:
// Read only reference value (const)
// get only Pool class from pg package
const { Pool } = require('pg');

// create an instance from Pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL && process.env.DATABASE_URL.includes('render.com')
    ? { rejectUnauthorized: false }
    : false
});

module.exports = pool;
