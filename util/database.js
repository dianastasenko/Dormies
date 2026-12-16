// util/database.js - One reusable MySQL connection pool.
require('dotenv').config();

const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'dormies',
  waitForConnections: true,
  connectionLimit: 10,
  // Needed for caching_sha2_password on a local (localhost-only) MySQL server
  allowPublicKeyRetrieval: true
});

module.exports = pool.promise();