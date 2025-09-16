// src/controllers/hotelController.js
const db = require("../config/database");

// Search hotels by city
exports.searchHotels = (req, res) => {
    const { city, checkIn, checkOut } = req.query;

    if (!city) {
        return res.status(400).json({ success: false, message: "City is required" });
    }

    const sql = `SELECT * FROM hotels WHERE city = ?`;
    db.all(sql, [city], (err, rows) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, hotels: rows });
    });
};

// Get hotel by ID
exports.getHotelById = (req, res) => {
    const { id } = req.params;

    const sql = `SELECT * FROM hotels WHERE id = ?`;
    db.get(sql, [id], (err, row) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        if (!row) return res.status(404).json({ success: false, message: "Hotel not found" });

        res.json({ success: true, hotel: row });
    });
};

// Book a hotel
exports.bookHotel = (req, res) => {
    const { hotelId, checkIn, checkOut, guests } = req.body;
    const userId = req.user.id;

    if (!hotelId || !checkIn || !checkOut) {
        return res.status(400).json({ success: false, message: "hotelId, checkIn, and checkOut are required" });
    }

    const sql = `
        INSERT INTO HotelBookings (user_id, hotel_id, check_in, check_out, guests, status)
        VALUES (?, ?, ?, ?, ?, 'CONFIRMED')
    `;

    db.run(sql, [userId, hotelId, checkIn, checkOut, guests || 1], function (err) {
        if (err) return res.status(400).json({ success: false, message: err.message });

        res.json({
            success: true,
            bookingReference: "HT" + Date.now(),
            bookingId: this.lastID
        });
    });
};
