import { Router } from "express";
import auth from "../middleware/auth.js";
import { createBooking, getUserBookings, cancelBooking } from "../controllers/booking.controller.js";

const bookingRouter = Router();

// Routes
bookingRouter.post("/", auth, createBooking);          // Create a booking
bookingRouter.get("/my", auth, getUserBookings);       // Get bookings for logged-in user
bookingRouter.put("/cancel/:id", auth, cancelBooking); // Cancel a booking

// ✅ Missing export added here
export default bookingRouter;



