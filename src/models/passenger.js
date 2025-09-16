const db = require("../config/database");

const Passenger = {
    add: (bookingId, name, age, passportNumber, callback) => {
        const sql = `INSERT INTO passengers (booking_id, name, age, passport_number) VALUES (?, ?, ?, ?)`;
        db.run(sql, [bookingId, name, age, passportNumber], function (err) {
            callback(err, { id: this.lastID });
        });
    },

    getByBooking: (bookingId, callback) => {
        db.all("SELECT * FROM passengers WHERE booking_id = ?", [bookingId], callback);
    }
};

module.exports = Passenger;
