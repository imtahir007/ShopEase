const express = require("express");
const { getPool, sql } = require("../config/db");
const auth = require("../middleware/auth");
const router = express.Router();

router.use(auth);

router.get("/", async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().input("userId", sql.Int, req.user.id).query(`
      SELECT c.id, c.quantity, p.id AS productId, p.name, p.price, p.imageUrl, p.stock
      FROM CartItems c JOIN Products p ON p.id=c.productId WHERE c.userId=@userId ORDER BY c.id DESC`);
    res.json(result.recordset);
  } catch (err) { res.status(500).json({ message: "Could not load cart." }); }
});

router.post("/", async (req, res) => {
  const productId = Number(req.body.productId);
  const quantity = Math.max(1, Number(req.body.quantity || 1));
  try {
    const pool = await getPool();
    const product = await pool.request().input("productId", sql.Int, productId)
      .query("SELECT id,stock FROM Products WHERE id=@productId");
    if (!product.recordset.length) return res.status(404).json({ message: "Product not found." });
    const current = await pool.request().input("userId", sql.Int, req.user.id).input("productId", sql.Int, productId)
      .query("SELECT id,quantity FROM CartItems WHERE userId=@userId AND productId=@productId");
    const newQty = quantity + (current.recordset[0]?.quantity || 0);
    if (newQty > product.recordset[0].stock) return res.status(400).json({ message: "Not enough stock available." });
    if (current.recordset.length) {
      await pool.request().input("id", sql.Int, current.recordset[0].id).input("quantity", sql.Int, newQty)
        .query("UPDATE CartItems SET quantity=@quantity WHERE id=@id");
    } else {
      await pool.request().input("userId", sql.Int, req.user.id).input("productId", sql.Int, productId).input("quantity", sql.Int, quantity)
        .query("INSERT INTO CartItems(userId,productId,quantity) VALUES(@userId,@productId,@quantity)");
    }
    res.json({ message: "Added to cart." });
  } catch (err) { console.error(err); res.status(500).json({ message: "Could not add item." }); }
});

router.put("/:id", async (req, res) => {
  const quantity = Number(req.body.quantity);
  if (!Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ message: "Quantity must be at least 1." });
  try {
    const pool = await getPool();
    const result = await pool.request().input("id", sql.Int, Number(req.params.id)).input("userId", sql.Int, req.user.id)
      .input("quantity", sql.Int, quantity)
      .query(`UPDATE c SET quantity=@quantity FROM CartItems c JOIN Products p ON p.id=c.productId
        WHERE c.id=@id AND c.userId=@userId AND @quantity <= p.stock`);
    if (!result.rowsAffected[0]) return res.status(400).json({ message: "Item not found or stock limit exceeded." });
    res.json({ message: "Cart updated." });
  } catch (err) { res.status(500).json({ message: "Could not update cart." }); }
});

router.delete("/:id", async (req, res) => {
  try {
    const pool = await getPool();
    await pool.request().input("id", sql.Int, Number(req.params.id)).input("userId", sql.Int, req.user.id)
      .query("DELETE FROM CartItems WHERE id=@id AND userId=@userId");
    res.json({ message: "Item removed." });
  } catch (err) { res.status(500).json({ message: "Could not remove item." }); }
});

module.exports = router;
