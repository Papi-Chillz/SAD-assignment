const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/User");

// GET /users/register
router.get("/register", (req, res) => {
  res.render("register", { title: "Register" });
});

// POST /users/register
router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  try {
    // Hash password before saving
    const hash = await bcrypt.hash(password, 10);
    await User.create({ username, password: hash });
    res.redirect("/users/login");
  } catch (err) {
    console.error(err);
    res.send("Error registering user. Username may already exist.");
  }
});

// GET /users/logout
router.get("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.error(err);
      return res.send("Error logging out.");
    }
    res.redirect("/users/login"); // redirect to login after logout
  });
});

module.exports = router;
