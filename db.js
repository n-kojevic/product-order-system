// db.js
const { Pool } = require("pg");

// PostgreSQL connection pool configuration
const pool = new Pool({
  user: "postgres", // PostgreSQL username
  host: "localhost", // database host
  database: "order_system", // database name
  password: "password", // PostgreSQL password (do NOT hardcode in production)
  port: 5432, // default PostgreSQL port
});

module.exports = pool;
