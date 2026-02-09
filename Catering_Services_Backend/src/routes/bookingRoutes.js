const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const authMiddleware = require("../middleware/authMiddleware");

// Book a service
router.post("/book", authMiddleware, bookingController.createBooking);

// List all the Bookings
router.get("/my-bookings", authMiddleware, bookingController.myBookings);


module.exports = router;
