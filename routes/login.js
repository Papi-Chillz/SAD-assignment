const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/User");

// GET /users/login
router.get("/login", (req, res) => {
  res.render("login", { title: "Login" });
});

// POST /users/login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    // Look for the user in MySQL
    const user = await User.findOne({ where: { username } });
    if (!user) return res.send("Invalid username or password");

    // Compare hashed passwords
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.send("Invalid username or password");

    // Save user in session
    req.session.user = { id: user.id, username: user.username };
    res.redirect("/dashboard");
  } catch (err) {
    console.error(err);
    res.send("Login error");
  }
});

module.exports = router;
