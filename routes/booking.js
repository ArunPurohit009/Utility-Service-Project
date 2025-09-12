const express = require("express");
const router = express.Router();

const bookingController = require("../controller/booking-controller");
const authenticateUser = require("../middleware/authenticateUser");
const authorizeRoles = require("../middleware/authorizeRoles");

router.post(
  "/all",
  authenticateUser,
  bookingController.getAllBookings
);

router.post(
  "/details",
  authenticateUser,
  bookingController.getBookingDetails
);

router.post(
  "/register",
  authenticateUser,authorizeRoles("customer"),
  bookingController.registerBooking
);

router.put(
  "/update",
  authenticateUser,authorizeRoles("customer",'service-person'),
  bookingController.updateBooking
);

router.post(
  "/complaint/register",
  authenticateUser,authorizeRoles("customer"),
  bookingController.registerComplaint
);

router.put(
  "/complaint/update",
  authenticateUser,authorizeRoles("customer",'service-person'),
  bookingController.updateComplaint
);

router.post(
  "/complaint/all",
  authenticateUser,
  bookingController.getAllComplaints
);

module.exports = router;