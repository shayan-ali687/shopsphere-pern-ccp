const express = require("express");
const pool = require("../db");

const router = express.Router();

function formatProduct(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    category: row.category,
    stock: row.stock,
    rating: Number(row.rating),
    emoji: row.emoji,
    createdAt: row.created_at,
  };
}

// GET /api/products?search=mouse&category=Electronics&minPrice=1000&maxPrice=10000&sort=price_asc
router.get("/", async (req, res, next) => {
  try {
    const { search = "", category = "All", minPrice, maxPrice, sort = "featured" } = req.query;
    const conditions = [];
    const values = [];

    if (search.trim()) {
      values.push(`%${search.trim()}%`);
      conditions.push(`(name ILIKE $${values.length} OR description ILIKE $${values.length} OR category ILIKE $${values.length})`);
    }

    if (category && category !== "All") {
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }

    if (minPrice !== undefined && minPrice !== "") {
      const value = Number(minPrice);
      if (Number.isNaN(value) || value < 0) {
        return res.status(400).json({ message: "minPrice must be a non-negative number." });
      }
      values.push(value);
      conditions.push(`price >= $${values.length}`);
    }

    if (maxPrice !== undefined && maxPrice !== "") {
      const value = Number(maxPrice);
      if (Number.isNaN(value) || value < 0) {
        return res.status(400).json({ message: "maxPrice must be a non-negative number." });
      }
      values.push(value);
      conditions.push(`price <= $${values.length}`);
    }

    const sortOptions = {
      featured: "rating DESC, id ASC",
      price_asc: "price ASC, id ASC",
      price_desc: "price DESC, id ASC",
      name_asc: "name ASC",
      newest: "created_at DESC, id DESC",
    };

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const orderBy = sortOptions[sort] || sortOptions.featured;
    const result = await pool.query(
      `SELECT * FROM products ${whereClause} ORDER BY ${orderBy}`,
      values
    );

    res.json({ products: result.rows.map(formatProduct), count: result.rowCount });
  } catch (error) {
    next(error);
  }
});

// GET /api/products/categories
router.get("/categories", async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT DISTINCT category FROM products ORDER BY category ASC"
    );
    res.json({ categories: result.rows.map((row) => row.category) });
  } catch (error) {
    next(error);
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Product id must be a positive integer." });
    }

    const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Product not found." });
    }

    res.json({ product: formatProduct(result.rows[0]) });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
