const db = require("../config/database");

const Airport = {
    getAll: (callback) => {
        db.all("SELECT * FROM airports", [], callback);
    }
};

module.exports = Airport;
