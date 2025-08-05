import { Router } from "express";
import auth from "../middleware/auth.js";
import { vendor } from "../middleware/vendor.js";
import {
  createProduct,
  getVendorProducts,
  updateProduct,
  deleteProduct,
  getVendorOrders,
  updateOrderStatus,
  getVendorEarnings,
  getVendorPaymentDetails
} from "../controllers/vendor.controller.js";
import upload from "../middleware/multer.js";

const vendorRouter = Router();

// Product Management Routes
vendorRouter.post("/products", auth, vendor, upload.array('image'), createProduct);
vendorRouter.get("/products", auth, vendor, getVendorProducts);
vendorRouter.put("/products/:id", auth, vendor, upload.array('image'), updateProduct);
vendorRouter.delete("/products/:id", auth, vendor, deleteProduct);

// Order Management Routes
vendorRouter.get("/orders", auth, vendor, getVendorOrders);
vendorRouter.put("/orders/:orderId/products/:productId/status", auth, vendor, updateOrderStatus);

// Earnings Report
vendorRouter.get("/earnings", auth, vendor, getVendorEarnings);

// Payment Details
vendorRouter.get("/payment-details", auth, vendor, getVendorPaymentDetails);

export default vendorRouter;


