const db = require("../config/database");

const Airline = {
    getAll: (callback) => {
        db.all("SELECT * FROM airlines", [], callback);
    }
};

module.exports = Airline;
