const express = require('express');
const router = express.Router();
const Parcel = require('../models/Parcel');
const Payment = require('../models/Payment');

// Middleware to protect the dashboard
function isLoggedIn(req, res, next) {
  if (req.session.user) return next();
  res.redirect('/users/login');
}

// GET /dashboard
router.get('/', isLoggedIn, async (req, res) => {
  try {
    const totalParcels = await Parcel.count();
    const deliveredParcels = await Parcel.count({ where: { status: 'Delivered' } });
    const pendingParcels = await Parcel.count({ where: { status: 'Pending' } });

    const payments = await Payment.findAll();
    const totalPayments = payments.reduce((sum, p) => sum + p.amount, 0);

    res.render('dashboard', {
      stats: { totalParcels, deliveredParcels, pendingParcels, totalPayments },
      user: req.session.user
    });
  } catch (err) {
    console.error(err);
    res.send('Error loading dashboard.');
  }
});

module.exports = router;
