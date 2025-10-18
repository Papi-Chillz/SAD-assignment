const express = require("express");
const path = require("path");
const session = require("express-session");
const sequelize = require("./config/database"); // MySQL connection

// Models
const Parcel = require("./models/Parcel");
const Payment = require("./models/Payment");
const User = require("./models/User");

const app = express();

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

// Express session
app.use(session({
  secret: "nkhwazi_secret_key",
  resave: false,
  saveUninitialized: false
}));

// Make user available in all views
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

// Route protection middleware
function isAuthenticated(req, res, next) {
  if (req.session.user) return next();
  res.redirect("/users/login");
}

// Routes
const userRoutes = require("./routes/users");       // Registration
const loginRoutes = require("./routes/login");      // Login/Logout
const dashboardRoutes = require("./routes/dashboard");
const parcelRoutes = require("./routes/parcels");
const paymentRoutes = require("./routes/payments");
const indexRoutes = require("./routes/index");

app.use("/", indexRoutes);
app.use("/users", userRoutes);
app.use("/users", loginRoutes);

// Protected routes
app.use("/dashboard", isAuthenticated, dashboardRoutes);
app.use("/parcels", isAuthenticated, parcelRoutes);
app.use("/payments", isAuthenticated, paymentRoutes);

// Sync database and start server
sequelize.sync({ alter: true })
  .then(() => {
    app.listen(4000, () => console.log("🚚 Nkhwazi Courier running on port 4000"));
  })
  .catch(err => console.error("❌ MySQL connection error:", err));
