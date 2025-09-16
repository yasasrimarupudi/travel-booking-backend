const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Define database file path
const dbPath = path.resolve(__dirname, "../../database/travel_booking.db");

// Connect to SQLite database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("❌ Could not connect to database:", err.message);
    } else {
        console.log("✅ Connected to SQLite database at", dbPath);
    }
});

// Export database connection
module.exports = db;
