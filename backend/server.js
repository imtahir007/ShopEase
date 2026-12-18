require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { getPool } = require("./config/db");

const app = express();
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173")
  .split(",").map((origin) => origin.trim()).filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    // Allow server-to-server tools and local requests without an Origin header.
    if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("This origin is not allowed by CORS."));
  },
  credentials: true,
}));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => res.json({
  status: "ok",
  message: "ShopEase API is running.",
  timestamp: new Date().toISOString(),
}));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/cart", require("./routes/cart"));
app.use("/api/orders", require("./routes/orders"));

app.use((err, req, res, next) => {
  console.error("API error:", err.message);
  res.status(500).json({ message: "Unexpected server error." });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  console.log(`ShopEase backend running on port ${PORT}`);
  try { await getPool(); console.log("SQL Server connected successfully."); }
  catch (err) { console.error("SQL Server connection failed:", err.message); }
});
