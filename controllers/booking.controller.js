import Booking from "../models/booking.model.js";
import UserModel from "../models/user.model.js";

// Create a new booking
export const createBooking = async (req, res) => {
  try {
    const { serviceType, date, timeSlot, location } = req.body;
    
    // Validate required fields
    if (!serviceType || !date || !timeSlot || !location) {
      return res.status(400).json({
        message: "All fields are required: serviceType, date, timeSlot, location",
        error: true,
        success: false
      });
    }
    
    // Validate service type
    const validServiceTypes = ["Catering", "Decoration", "Travel"];
    if (!validServiceTypes.includes(serviceType)) {
      return res.status(400).json({
        message: "Invalid service type. Must be one of: Catering, Decoration, Travel",
        error: true,
        success: false
      });
    }
    
    // Validate date
    const bookingDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (bookingDate < today) {
      return res.status(400).json({
        message: "Booking date cannot be in the past",
        error: true,
        success: false
      });
    }
    
    const newBooking = new Booking({
      userId: req.userId,
      serviceType,
      date: bookingDate,
      timeSlot,
      location
    });
    
    const saved = await newBooking.save();
    
    // Populate user details in the response
    await saved.populate('userId', 'name email mobile');
    
    res.status(201).json({
      message: "Booking created successfully",
      error: false,
      success: true,
      data: saved
    });
  } catch (err) {
    console.error("Booking creation error:", err);
    res.status(500).json({
      message: "Failed to create booking",
      error: true,
      success: false,
      details: err.message
    });
  }
};

// Get all bookings for the logged-in user
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.userId })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
      
    res.json({
      message: "Bookings fetched successfully",
      error: false,
      success: true,
      data: bookings
    });
  } catch (err) {
    console.error("Fetch bookings error:", err);
    res.status(500).json({
      message: "Failed to fetch bookings",
      error: true,
      success: false,
      details: err.message
    });
  }
};

// Get booking by ID
export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await Booking.findById(id)
      .populate('userId', 'name email mobile');
    
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
        error: true,
        success: false
      });
    }
    
    // Check if user is authorized to view this booking
    if (booking.userId.toString() !== req.userId && req.userRole !== 'ADMIN') {
      return res.status(403).json({
        message: "Unauthorized to access this booking",
        error: true,
        success: false
      });
    }
    
    res.json({
      message: "Booking fetched successfully",
      error: false,
      success: true,
      data: booking
    });
  } catch (err) {
    console.error("Fetch booking by ID error:", err);
    res.status(500).json({
      message: "Failed to fetch booking",
      error: true,
      success: false,
      details: err.message
    });
  }
};

// Get all bookings (admin only)
export const getAllBookings = async (req, res) => {
  try {
    // Check if user is admin
    const user = await UserModel.findById(req.userId);
    if (user.role !== 'ADMIN') {
      return res.status(403).json({
        message: "Unauthorized access. Admin only.",
        error: true,
        success: false
      });
    }
    
    const bookings = await Booking.find()
      .populate('userId', 'name email mobile')
      .sort({ createdAt: -1 });
      
    res.json({
      message: "All bookings fetched successfully",
      error: false,
      success: true,
      data: bookings
    });
  } catch (err) {
    console.error("Fetch all bookings error:", err);
    res.status(500).json({
      message: "Failed to fetch all bookings",
      error: true,
      success: false,
      details: err.message
    });
  }
};

// Update booking status (admin only)
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Check if user is admin
    const user = await UserModel.findById(req.userId);
    if (user.role !== 'ADMIN') {
      return res.status(403).json({
        message: "Unauthorized access. Admin only.",
        error: true,
        success: false
      });
    }
    
    // Validate status
    const validStatuses = ["Pending", "Confirmed", "Cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status. Must be one of: Pending, Confirmed, Cancelled",
        error: true,
        success: false
      });
    }
    
    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('userId', 'name email');
    
    if (!updatedBooking) {
      return res.status(404).json({
        message: "Booking not found",
        error: true,
        success: false
      });
    }
    
    res.json({
      message: "Booking status updated successfully",
      error: false,
      success: true,
      data: updatedBooking
    });
  } catch (err) {
    console.error("Update booking status error:", err);
    res.status(500).json({
      message: "Failed to update booking status",
      error: true,
      success: false,
      details: err.message
    });
  }
};

// Cancel booking
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find the booking to check ownership
    const booking = await Booking.findById(id);
    
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
        error: true,
        success: false
      });
    }
    
    // Check if user owns this booking or is admin
    const user = await UserModel.findById(req.userId);
    if (booking.userId.toString() !== req.userId && user.role !== 'ADMIN') {
      return res.status(403).json({
        message: "Unauthorized to cancel this booking",
        error: true,
        success: false
      });
    }
    
    // Check if booking is already cancelled
    if (booking.status === "Cancelled") {
      return res.status(400).json({
        message: "Booking is already cancelled",
        error: true,
        success: false
      });
    }
    
    const updated = await Booking.findByIdAndUpdate(
      id,
      { status: "Cancelled" },
      { new: true }
    ).populate('userId', 'name email');
    
    res.json({
      message: "Booking cancelled successfully",
      error: false,
      success: true,
      data: updated
    });
  } catch (err) {
    console.error("Cancellation failed:", err);
    res.status(500).json({
      message: "Cancellation failed",
      error: true,
      success: false,
      details: err.message
    });
  }
}
