const db = require("../config/database");

const Payment = {
    create: (bookingId, amount, status, method, callback) => {
        const sql = `INSERT INTO payments (booking_id, amount, status, payment_method) VALUES (?, ?, ?, ?)`;
        db.run(sql, [bookingId, amount, status, method], function (err) {
            callback(err, { id: this.lastID });
        });
    },

    getByBooking: (bookingId, callback) => {
        db.all("SELECT * FROM payments WHERE booking_id = ?", [bookingId], callback);
    }
};

module.exports = Payment;
