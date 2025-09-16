const express = require("express");
const db = require("../config/database");

const router = express.Router();

// GET /api/cities
router.get("/", async (req, res, next) => {
  try {
    const cities = await db.all("SELECT DISTINCT location AS city FROM hotels");
    res.json({ success: true, cities });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
