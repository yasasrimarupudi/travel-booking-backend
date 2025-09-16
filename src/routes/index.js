const express = require("express");
const router = express.Router();

// Import sub-routes
const authRoutes = require("./authRoutes");
const flightRoutes = require("./flightRoutes");
const hotelRoutes = require("./hotelRoutes");
const packageRoutes = require("./packageRoutes");
const bookingRoutes = require("./bookingRoutes");
const paymentRoutes = require("./paymentRoutes");

// Mount routes
router.use("/auth", authRoutes);
router.use("/flights", flightRoutes);
router.use("/hotels", hotelRoutes);
router.use("/packages", packageRoutes);
router.use("/bookings", bookingRoutes);
router.use("/payments", paymentRoutes);
router.use("/airports", require("./airportRoutes"));
router.use("/cities", require("./cityRoutes"));
module.exports = router;
