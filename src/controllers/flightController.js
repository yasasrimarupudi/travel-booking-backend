const db = require("../config/database");

// Get all flights
exports.getAllFlights = (req, res) => {
    const sql = `SELECT * FROM Flights`;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, flights: rows });
    });
};

// Search flights
exports.searchFlights = (req, res) => {
    const { from, to, departDate } = req.query;
    const sql = `
        SELECT * FROM Flights
        WHERE sourceAirport = ? AND destinationAirport = ? AND date(departureTime) = ?
    `;
    db.all(sql, [from, to, departDate], (err, rows) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true, flights: rows });
    });
};

// Get single flight
exports.getFlightById = (req, res) => {
    const { id } = req.params;
    const sql = `SELECT * FROM Flights WHERE id = ?`;
    db.get(sql, [id], (err, row) => {
        if (err || !row) {
            return res.status(404).json({ success: false, message: "Flight not found" });
        }
        res.json({ success: true, flight: row });
    });
};

// Book a flight  ✅ UPDATED
// Book a flight ✅ FIXED for contact details
exports.bookFlight = (req, res) => {
    const { flightId, journeyDate, class: flightClass, passengers, contactDetails } = req.body;
    const userId = req.user.id;

    if (!flightClass) {
        return res.status(400).json({ success: false, message: "Class is required" });
    }

    if (!contactDetails || !contactDetails.email || !contactDetails.phone) {
        return res.status(400).json({ success: false, message: "Contact details are required" });
    }

    const sql = `
        INSERT INTO FlightBookings
        (userId, flightId, journeyDate, class, contact_email, contact_phone, status)
        VALUES (?, ?, ?, ?, ?, ?, 'CONFIRMED')
    `;

    db.run(
        sql,
        [userId, flightId, journeyDate, flightClass, contactDetails.email, contactDetails.phone],
        function (err) {
            if (err) return res.status(400).json({ success: false, message: err.message });

            res.json({
                success: true,
                bookingReference: "FL" + Date.now(),
                bookingId: this.lastID,
            });
        }
    );
};
