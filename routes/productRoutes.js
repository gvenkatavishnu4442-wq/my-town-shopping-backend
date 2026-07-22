import express from "express";
import {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// ==============================
// Public Routes
// ==============================
router.get("/", getProducts);
router.get("/:id", getProductById);

// ==============================
// Shop Routes
// ==============================
router.post(
  "/",
  protect,
  authorizeRoles("shop"),
  addProduct
);

router.put(
  "/:id",
  protect,
  authorizeRoles("shop"),
  updateProduct
);

// ==============================
// Admin & Shop Delete Product
// ==============================
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin", "shop"),
  deleteProduct
);

export default router;