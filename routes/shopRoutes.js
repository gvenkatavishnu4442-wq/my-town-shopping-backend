import express from "express";
import {
  addShop,
  getShops,
  getShopById,
  updateShop,
  deleteShop,
} from "../controllers/shopController.js";

import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", getShops);
router.get("/:id", getShopById);

// Shop Only
router.post("/", protect, authorizeRoles("shop"), addShop);

router.put("/:id", protect, authorizeRoles("shop"), updateShop);

// Admin Only
router.delete("/:id", protect, authorizeRoles("admin"), deleteShop);

export default router;