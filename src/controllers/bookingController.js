// src/controllers/bookingController.js
const Booking = require("../models/booking");   // ✅ single import only

// Get all bookings for the logged-in user
exports.getAllBookings = (req, res) => {
  const userId = req.user.id; // req.user is set by auth middleware
  Booking.getByUser(userId, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch bookings" });
    }
    res.json({ success: true, bookings: rows });
  });
};

// Create a booking
exports.createBooking = (req, res) => {
  const { booking_type, reference, status } = req.body;
  const userId = req.user.id;

  Booking.create(
    userId,
    booking_type,
    reference,
    status || "pending",
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: "Failed to create booking" });
      }
      res.status(201).json({ success: true, bookingId: result.id });
    }
  );
};

// Update booking – placeholder
exports.updateBooking = (req, res) => {
  return res.status(501).json({ error: "Update booking not implemented" });
};

// Delete booking – placeholder
exports.deleteBooking = (req, res) => {
  return res.status(501).json({ error: "Delete booking not implemented" });
};

// Get all bookings for the logged-in user (alias for getAllBookings)
exports.getUserBookings = (req, res) => {
  const userId = req.user.id;
  Booking.getByUser(userId, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch bookings" });
    }
    res.json({ success: true, bookings: rows });
  });
};

// Get a single flight booking by ID
exports.getFlightBookingById = (req, res) => {
  const { id } = req.params;
  Booking.getFlightBookingById(id, (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch flight booking" });
    }
    if (!row) {
      return res.status(404).json({ error: "Flight booking not found" });
    }
    res.json({ success: true, booking: row });
  });
};

// Cancel a flight booking
exports.cancelFlightBooking = (req, res) => {
  const { id } = req.params;
  Booking.cancelFlightBooking(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Failed to cancel booking" });
    }
    if (result.changes === 0) {
      return res.status(404).json({ error: "Flight booking not found" });
    }
    res.json({ success: true, message: "Flight booking cancelled" });
  });
};
