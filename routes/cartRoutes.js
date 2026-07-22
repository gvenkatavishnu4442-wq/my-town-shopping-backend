import express from "express";
import {
  addToCart,
  getCartItems,
  updateCartItem,
  deleteCartItem,
} from "../controllers/cartController.js";

import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Customer Only Routes
router.post("/", protect, authorizeRoles("customer"), addToCart);

router.get("/", protect, authorizeRoles("customer"), getCartItems);

router.put("/:id", protect, authorizeRoles("customer"), updateCartItem);

router.delete("/:id", protect, authorizeRoles("customer"), deleteCartItem);

export default router;