const express = require("express");
const router = express.Router();
const Parcel = require("../models/Parcel");

// Middleware to protect routes
function isLoggedIn(req, res, next) {
  if (req.session.user) return next();
  res.redirect("/users/login");
}

// GET /parcels
router.get("/", isLoggedIn, async (req, res) => {
  try {
    const parcels = await Parcel.findAll();
    res.render("parcels", { title: "Manage Parcels", parcels });
  } catch (err) {
    console.error(err);
    res.send("Error fetching parcels.");
  }
});

// POST /parcels/add
router.post("/add", isLoggedIn, async (req, res) => {
  const { senderName, receiverName, weight, type, price, shipmentMethod, estimatedArrival } = req.body;
  try {
    await Parcel.create({ senderName, receiverName, weight, type, price, shipmentMethod, estimatedArrival });
    res.redirect("/parcels");
  } catch (err) {
    console.error(err);
    res.send("Error adding parcel.");
  }
});

module.exports = router;
