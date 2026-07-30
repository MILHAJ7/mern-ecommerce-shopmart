const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");
const upload = require("../middleware/upload"); // ✅ Import Multer

// ==================== PUBLIC ROUTES ====================

// Get All Products
router.get("/", getProducts);

// Get Single Product
router.get("/:id", getProductById);

// ==================== ADMIN ROUTES ====================

// Add Product
router.post(
  "/",
  protect,
  admin,
  upload.single("image"), // ✅ Parses multipart/form-data
  addProduct
);

// Update Product
router.put(
  "/:id",
  protect,
  admin,
  upload.single("image"),
  updateProduct
);

// Delete Product
router.delete(
  "/:id",
  protect,
  admin,
  deleteProduct
);

module.exports = router;