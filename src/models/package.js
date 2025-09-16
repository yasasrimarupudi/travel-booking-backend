const db = require("../config/database");

const Package = {
  getAll: (callback) => {
    db.all("SELECT * FROM packages", [], callback);
  },

  getById: (id, callback) => {
    db.get("SELECT * FROM packages WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    const { name, description, price, duration_days } = data;
    const sql = `INSERT INTO packages (name, description, price, duration_days) VALUES (?, ?, ?, ?)`;
    db.run(sql, [name, description, price, duration_days], function (err) {
      if (err) return callback(err);
      db.get("SELECT * FROM packages WHERE id = ?", [this.lastID], callback);
    });
  },

  update: (id, data, callback) => {
    const { name, description, price, duration_days } = data;
    const sql = `UPDATE packages SET name = ?, description = ?, price = ?, duration_days = ? WHERE id = ?`;
    db.run(sql, [name, description, price, duration_days, id], function (err) {
      if (err) return callback(err);
      db.get("SELECT * FROM packages WHERE id = ?", [id], callback);
    });
  },

  delete: (id, callback) => {
    db.run("DELETE FROM packages WHERE id = ?", [id], function (err) {
      if (err) return callback(err);
      callback(null, this.changes);
    });
  },
};

module.exports = Package;
