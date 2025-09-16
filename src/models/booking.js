const db = require("../config/database");

const Booking = {
  // Create a new booking
  create: (userId, bookingType, reference, status, callback) => {
    const sql = `INSERT INTO bookings (user_id, booking_type, reference, status)
                 VALUES (?, ?, ?, ?)`;
    db.run(sql, [userId, bookingType, reference, status], function (err) {
      callback(err, { id: this.lastID });
    });
  },

  // Get all bookings for a specific user
  getByUser: (userId, callback) => {
    const sql = `SELECT * FROM bookings WHERE user_id = ?`;
    db.all(sql, [userId], callback);
  },

  // Fetch a single flight booking by ID
  getFlightBookingById: (id, callback) => {
    const sql = `SELECT * FROM FlightBookings WHERE id = ?`;
    db.get(sql, [id], callback);
  },

  // Cancel a flight booking
  cancelFlightBooking: (id, callback) => {
    const sql = `UPDATE FlightBookings SET status = 'CANCELLED' WHERE id = ?`;
    db.run(sql, [id], function (err) {
      callback(err, { changes: this.changes });
    });
  }
};

module.exports = Booking;
