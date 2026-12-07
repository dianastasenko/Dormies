// connecting node.js to the MySQL database
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  database: 'dormies',
  password: 'password',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool.promise();