const express = require("express");
const db = require("../config/database");

const router = express.Router();

// GET /api/airports?search=del
router.get("/", async (req, res, next) => {
  try {
    const { search } = req.query;
    let query = "SELECT code, name, city, country FROM airports";
    let params = [];

    if (search) {
      query += " WHERE city LIKE ? OR name LIKE ? OR code LIKE ?";
      params = [`%${search}%`, `%${search}%`, `%${search}%`];
    }

    const airports = await db.all(query, params);
    res.json({ success: true, airports });
  } catch (err) {
    next(err);
  }
});

module.exports = router;