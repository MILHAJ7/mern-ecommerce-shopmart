const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  getMyOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

// Create Order
router.post("/", protect, createOrder);

// Logged-in User Orders
router.get("/myorders", protect, getMyOrders);

// Get All Orders
router.get("/", getOrders);

// Update Order Status
router.put("/:id", updateOrderStatus);

module.exports = router;