const express = require("express");
const { getPool, sql } = require("../config/db");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const pool = await getPool();
    const search = (req.query.search || "").trim();
    const category = (req.query.category || "").trim();
    const minPrice = Number(req.query.minPrice || 0);
    const maxPrice = Number(req.query.maxPrice || 99999999.99);
    const sort = req.query.sort === "price_asc" ? "price ASC" :
      req.query.sort === "price_desc" ? "price DESC" :
      req.query.sort === "popular" ? "popularity DESC" : "id DESC";
    const page = Math.max(1, parseInt(req.query.page || "1", 10));
    const limit = 8;
    const offset = (page - 1) * limit;

    const request = pool.request()
      .input("search", sql.NVarChar, `%${search}%`)
      .input("category", sql.NVarChar, category)
      .input("minPrice", sql.Decimal(10,2), minPrice)
      .input("maxPrice", sql.Decimal(10,2), maxPrice)
      .input("offset", sql.Int, offset)
      .input("limit", sql.Int, limit);

    const where = `WHERE name LIKE @search AND (@category = '' OR category = @category)
      AND price >= @minPrice AND price <= @maxPrice`;
    const count = await request.query(`SELECT COUNT(*) AS total FROM Products ${where}`);
    const result = await request.query(`SELECT id,name,description,category,price,popularity,imageUrl,stock
      FROM Products ${where} ORDER BY ${sort} OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY`);
    res.json({ products: result.recordset, total: count.recordset[0].total, page, pages: Math.max(1, Math.ceil(count.recordset[0].total / limit)) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not load products." });
  }
});

router.get("/categories", async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query("SELECT DISTINCT category FROM Products ORDER BY category");
    res.json(result.recordset.map(x => x.category));
  } catch (err) {
    res.status(500).json({ message: "Could not load categories." });
  }
});

module.exports = router;
