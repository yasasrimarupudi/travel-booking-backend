const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const auth = require("../middleware/auth");

// Existing routes…
router.get("/", auth, bookingController.getUserBookings);
router.get("/flight/:id", auth, bookingController.getFlightBookingById);

// ✅ NEW cancel endpoint – use PATCH to update status
router.put("/flight/:id/cancel", auth, bookingController.cancelFlightBooking);

router.post("/", auth, bookingController.createBooking);
router.put("/:id", auth, bookingController.updateBooking);
router.delete("/:id", auth, bookingController.deleteBooking);

module.exports = router;
