const db = require("../config/database");

const Flight = {
    search: (origin, destination, callback) => {
        const sql = `
            SELECT f.*, a.name AS airline_name, o.code AS origin_code, d.code AS destination_code
            FROM flights f
            JOIN airlines a ON f.airline_id = a.id
            JOIN airports o ON f.origin_airport_id = o.id
            JOIN airports d ON f.destination_airport_id = d.id
            WHERE f.origin_airport_id = ? AND f.destination_airport_id = ?
        `;
        db.all(sql, [origin, destination], callback);
    },

    getById: (id, callback) => {
        db.get("SELECT * FROM flights WHERE id = ?", [id], callback);
    }
};

module.exports = Flight;
