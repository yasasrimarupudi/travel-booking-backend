const db = require("../config/database");

const Hotel = {
    getAll: (callback) => {
        db.all("SELECT * FROM hotels", [], callback);
    },

    getRooms: (hotelId, callback) => {
        const sql = `SELECT * FROM hotel_rooms WHERE hotel_id = ?`;
        db.all(sql, [hotelId], callback);
    }
};

module.exports = Hotel;
