const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getPool, sql } = require("../config/db");

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required." });
  if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters." });

  try {
    const pool = await getPool();
    const existing = await pool.request().input("email", sql.NVarChar, email.trim().toLowerCase())
      .query("SELECT id FROM Users WHERE email=@email");
    if (existing.recordset.length) return res.status(409).json({ message: "This email is already registered." });

    const hash = await bcrypt.hash(password, 10);
    const result = await pool.request()
      .input("name", sql.NVarChar, name.trim())
      .input("email", sql.NVarChar, email.trim().toLowerCase())
      .input("hash", sql.NVarChar, hash)
      .query("INSERT INTO Users(name,email,passwordHash) OUTPUT INSERTED.id, INSERTED.name, INSERTED.email VALUES(@name,@email,@hash)");
    const user = result.recordset[0];
    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Signup failed. Check database connection." });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email and password are required." });
  try {
    const pool = await getPool();
    const result = await pool.request().input("email", sql.NVarChar, email.trim().toLowerCase())
      .query("SELECT id,name,email,passwordHash FROM Users WHERE email=@email");
    const user = result.recordset[0];
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }
    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed. Check database connection." });
  }
});

module.exports = router;
