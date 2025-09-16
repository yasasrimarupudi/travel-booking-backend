const express = require("express");
const router = express.Router();
const flightController = require("../controllers/flightController");
const auth = require("../middleware/auth");

// List all flights
router.get("/", flightController.getAllFlights);

// Search flights
router.get("/search", flightController.searchFlights);

// Get a single flight by ID
router.get("/:id", flightController.getFlightById);

// Book a flight (protected)
router.post("/book", auth, flightController.bookFlight);

module.exports = router;
