require("dotenv").config();
const express = require("express");
const cors = require("cors"); // Import cors middleware
const path = require("path");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all routes
app.use(cors());

// Middleware to parse incoming JSON requests
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

/**
 * GET /products
 * Returns all products from the database
 */
app.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error("Error reading from database:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * POST /products
 * Adds a new product to the database
 */
app.post("/products", async (req, res) => {
  const { name, price } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *",
      [name, price]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error inserting into database:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * Root route for checking if the server is running
 */
app.get("/", (req, res) => {
  res.send("✅ Server is running");
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is listening at http://localhost:${PORT}`);
});
