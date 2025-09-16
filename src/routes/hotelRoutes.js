const express = require("express");
const router = express.Router();
const hotelController = require("../controllers/hotelController");
const auth = require("../middleware/auth");

// Search hotels
router.get("/search", hotelController.searchHotels);

// Get hotel by ID
router.get("/:id", hotelController.getHotelById);

// Book hotel (requires auth)
router.post("/book", auth, hotelController.bookHotel);

module.exports = router;
