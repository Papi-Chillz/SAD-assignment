// routes/payments.js
const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");

// Middleware to protect routes
function isLoggedIn(req, res, next) {
  if (req.session.user) return next();
  res.redirect("/users/login");
}

// GET /payments
router.get("/", isLoggedIn, async (req, res) => {
  try {
    const payments = await Payment.findAll({
      order: [["id", "ASC"]],
    });
    res.render("payments", { payments }); // send payments to template
  } catch (err) {
    console.error(err);
    res.send("Error fetching payments.");
  }
});

module.exports = router;
