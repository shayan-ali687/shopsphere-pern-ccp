const express = require("express");
const pool = require("../db");

const router = express.Router();

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// POST /api/orders
router.post("/", async (req, res, next) => {
  const client = await pool.connect();

  try {
    const { customer, items } = req.body || {};

    if (!customer || !customer.name?.trim() || !customer.email?.trim() ||
        !customer.phone?.trim() || !customer.address?.trim()) {
      return res.status(400).json({ message: "Customer name, email, phone and address are required." });
    }

    if (!isValidEmail(customer.email.trim())) {
      return res.status(400).json({ message: "Please provide a valid email address." });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Cart must contain at least one item." });
    }

    const normalizedItems = items.map((item) => ({
      productId: Number(item.productId),
      quantity: Number(item.quantity),
    }));

    const invalidItem = normalizedItems.find(
      (item) => !Number.isInteger(item.productId) || item.productId <= 0 ||
                !Number.isInteger(item.quantity) || item.quantity <= 0
    );
    if (invalidItem) {
      return res.status(400).json({ message: "Every item needs a valid productId and positive quantity." });
    }

    const uniqueProductIds = new Set(normalizedItems.map((item) => item.productId));
    if (uniqueProductIds.size !== normalizedItems.length) {
      return res.status(400).json({ message: "Duplicate products must be combined into one cart item." });
    }

    await client.query("BEGIN");

    const productIds = normalizedItems.map((item) => item.productId);
    const productsResult = await client.query(
      "SELECT id, name, price, stock FROM products WHERE id = ANY($1::int[]) FOR UPDATE",
      [productIds]
    );

    if (productsResult.rowCount !== normalizedItems.length) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "One or more products do not exist." });
    }

    const productsById = new Map(productsResult.rows.map((product) => [product.id, product]));
    let totalAmount = 0;

    for (const item of normalizedItems) {
      const product = productsById.get(item.productId);
      if (item.quantity > product.stock) {
        await client.query("ROLLBACK");
        return res.status(409).json({
          message: `Only ${product.stock} unit(s) of ${product.name} are available.`,
        });
      }
      totalAmount += Number(product.price) * item.quantity;
    }

    const orderResult = await client.query(
      `INSERT INTO orders
        (customer_name, customer_email, customer_phone, customer_address, total_amount)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, status, total_amount, created_at`,
      [
        customer.name.trim(),
        customer.email.trim(),
        customer.phone.trim(),
        customer.address.trim(),
        totalAmount.toFixed(2),
      ]
    );

    const order = orderResult.rows[0];

    for (const item of normalizedItems) {
      const product = productsById.get(item.productId);
      await client.query(
        "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES ($1, $2, $3, $4)",
        [order.id, item.productId, item.quantity, product.price]
      );
      await client.query(
        "UPDATE products SET stock = stock - $1 WHERE id = $2",
        [item.quantity, item.productId]
      );
    }

    await client.query("COMMIT");

    res.status(201).json({
      message: "Checkout request submitted successfully.",
      order: {
        id: order.id,
        status: order.status,
        totalAmount: Number(order.total_amount),
        createdAt: order.created_at,
      },
    });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    next(error);
  } finally {
    client.release();
  }
});

// GET /api/orders/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Order id must be a positive integer." });
    }

    const orderResult = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);
    if (orderResult.rowCount === 0) {
      return res.status(404).json({ message: "Order not found." });
    }

    const itemsResult = await pool.query(
      `SELECT oi.product_id, p.name, oi.quantity, oi.unit_price
       FROM order_items oi
       JOIN products p ON p.id = oi.product_id
       WHERE oi.order_id = $1
       ORDER BY oi.id ASC`,
      [id]
    );

    const order = orderResult.rows[0];
    res.json({
      order: {
        id: order.id,
        customerName: order.customer_name,
        customerEmail: order.customer_email,
        customerPhone: order.customer_phone,
        customerAddress: order.customer_address,
        totalAmount: Number(order.total_amount),
        status: order.status,
        createdAt: order.created_at,
        items: itemsResult.rows.map((item) => ({
          productId: item.product_id,
          name: item.name,
          quantity: item.quantity,
          unitPrice: Number(item.unit_price),
          itemTotal: Number(item.unit_price) * item.quantity,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
