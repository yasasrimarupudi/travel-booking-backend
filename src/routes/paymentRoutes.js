// src/routes/paymentRoutes.js
const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");
const auth = require("../middleware/auth");

// Create a payment
router.post("/", auth, paymentController.createPayment);

// Get all payments for the logged-in user
router.get("/", auth, paymentController.getUserPayments);

// ✅ NEW: initiate a payment
router.post("/initiate", auth, paymentController.initiatePayment);
router.post("/confirm", auth, paymentController.confirmPayment);

module.exports = router;
