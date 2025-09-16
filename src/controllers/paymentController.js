// src/controllers/paymentController.js
const Payment = require("../models/payment");

// Existing: create a payment
exports.createPayment = (req, res) => {
  const userId = req.user.id;
  const { amount, method, status } = req.body;

  Payment.create(userId, amount, method, status || "pending", (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to create payment" });
    res.status(201).json({ success: true, paymentId: result.id });
  });
};

// Existing: get all payments for the logged-in user
exports.getUserPayments = (req, res) => {
  const userId = req.user.id;
  Payment.getByUser(userId, (err, rows) => {
    if (err) return res.status(500).json({ error: "Failed to fetch payments" });
    res.json({ success: true, payments: rows });
  });
};

// ✅ NEW: initiate a payment
exports.initiatePayment = (req, res) => {
  // You can add any custom logic here – e.g., contact a payment gateway
  res.json({
    success: true,
    message: "Payment initiation successful (demo response)",
  });
};

exports.confirmPayment = async (req, res, next) => {
  try {
    const { paymentId } = req.body || {};
    if (!paymentId) {
      return res.status(400).json({ success: false, message: 'paymentId is required' });
    }

    const [affected] = await Payment.update(
      { status: 'confirmed' },
      { where: { id: paymentId } }
    );

    if (affected === 0) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    res.json({ success: true, message: 'Payment confirmed successfully' });
  } catch (err) {
    next(err);
  }
};
