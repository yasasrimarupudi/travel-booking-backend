const db = require("../config/database");

const User = {
    create: (name, email, password, role, callback) => {
        const sql = `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`;
        db.run(sql, [name, email, password, role], function (err) {
            callback(err, { id: this.lastID });
        });
    },

    findByEmail: (email, callback) => {
        const sql = `SELECT * FROM users WHERE email = ?`;
        db.get(sql, [email], callback);
    },

    findById: (id, callback) => {
        const sql = `SELECT * FROM users WHERE id = ?`;
        db.get(sql, [id], callback);
    }
};

module.exports = User;
