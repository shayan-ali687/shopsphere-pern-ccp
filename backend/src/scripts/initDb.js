const fs = require("fs");
const path = require("path");
const pool = require("../db");

async function initDb() {
  const schema = fs.readFileSync(path.join(__dirname, "../database/schema.sql"), "utf8");
  const seed = fs.readFileSync(path.join(__dirname, "../database/seed.sql"), "utf8");

  await pool.query(schema);
  const countResult = await pool.query("SELECT COUNT(*)::int AS count FROM products");
  if (countResult.rows[0].count === 0) {
    await pool.query(seed);
    console.log("Database schema created and products seeded.");
  } else {
    console.log("Database schema is ready. Existing products were kept.");
  }
}

initDb()
  .catch((error) => {
    console.error("Database initialization failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
