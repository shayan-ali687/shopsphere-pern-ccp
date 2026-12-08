const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productsRouter = require("./routes/products");
const ordersRouter = require("./routes/orders");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", service: "ShopSphere API", timestamp: new Date().toISOString() });
});

app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
