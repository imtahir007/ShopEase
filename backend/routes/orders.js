const express = require("express");
const { getPool, sql } = require("../config/db");
const auth = require("../middleware/auth");
const router = express.Router();
router.use(auth);

router.post("/checkout", async (req, res) => {
  const { paymentMethod } = req.body;
  if (!["Cash on Delivery", "Mock Card Payment"].includes(paymentMethod)) {
    return res.status(400).json({ message: "Select a valid mock payment method." });
  }
  const transaction = new sql.Transaction(await getPool());
  try {
    await transaction.begin();
    const request = new sql.Request(transaction);
    const cart = await request.input("userId", sql.Int, req.user.id).query(`
      SELECT c.productId,c.quantity,p.price,p.stock,p.name
      FROM CartItems c JOIN Products p ON p.id=c.productId WHERE c.userId=@userId`);
    if (!cart.recordset.length) {
      await transaction.rollback();
      return res.status(400).json({ message: "Your cart is empty." });
    }
    for (const item of cart.recordset) {
      if (item.quantity > item.stock) {
        await transaction.rollback();
        return res.status(400).json({ message: `Insufficient stock for ${item.name}.` });
      }
    }
    const total = cart.recordset.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const orderResult = await new sql.Request(transaction)
      .input("userId", sql.Int, req.user.id).input("total", sql.Decimal(10,2), total)
      .query("INSERT INTO Orders(userId,total,status) OUTPUT INSERTED.id VALUES(@userId,@total,'Confirmed')");
    const orderId = orderResult.recordset[0].id;
    for (const item of cart.recordset) {
      await new sql.Request(transaction)
        .input("orderId", sql.Int, orderId).input("productId", sql.Int, item.productId)
        .input("quantity", sql.Int, item.quantity).input("price", sql.Decimal(10,2), item.price)
        .query("INSERT INTO OrderItems(orderId,productId,quantity,unitPrice) VALUES(@orderId,@productId,@quantity,@price)");
      await new sql.Request(transaction).input("productId", sql.Int, item.productId).input("quantity", sql.Int, item.quantity)
        .query("UPDATE Products SET stock=stock-@quantity WHERE id=@productId");
    }
    await new sql.Request(transaction).input("userId", sql.Int, req.user.id)
      .query("DELETE FROM CartItems WHERE userId=@userId");
    await transaction.commit();
    res.status(201).json({ message: "Order placed successfully!", orderId, total: total.toFixed(2), paymentMethod });
  } catch (err) {
    console.error(err);
    try { await transaction.rollback(); } catch {}
    res.status(500).json({ message: "Checkout failed." });
  }
});

router.get("/my", async (req, res) => {
  try {
    const pool = await getPool();
    const orders = await pool.request().input("userId", sql.Int, req.user.id)
      .query("SELECT id,total,status,createdAt FROM Orders WHERE userId=@userId ORDER BY createdAt DESC");
    const output = [];
    for (const order of orders.recordset) {
      const items = await pool.request().input("orderId", sql.Int, order.id).query(`
        SELECT oi.quantity,oi.unitPrice,p.name,p.imageUrl FROM OrderItems oi
        JOIN Products p ON p.id=oi.productId WHERE oi.orderId=@orderId`);
      output.push({ ...order, items: items.recordset });
    }
    res.json(output);
  } catch (err) { res.status(500).json({ message: "Could not load order history." }); }
});

module.exports = router;
