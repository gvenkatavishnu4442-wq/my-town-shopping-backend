import express from "express";
import {
  placeOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Customer
router.post("/", protect, authorizeRoles("customer"), placeOrder);

// Customer, Shop, Admin
router.get(
  "/",
  protect,
  authorizeRoles("customer", "shop", "admin"),
  getOrders
);

// Customer, Shop, Admin
router.get(
  "/:id",
  protect,
  authorizeRoles("customer", "shop", "admin"),
  getOrderById
);

// Shop Only (Accept / Reject)
router.put(
  "/:id",
  protect,
  authorizeRoles("shop"),
  updateOrderStatus
);

// Admin Only
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteOrder
);

export default router;