import express from "express";
import {
  registerUser,
  loginUser,
  getUsers,
  deleteUser,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// =====================
// Public Routes
// =====================
router.post("/register", registerUser);
router.post("/login", loginUser);

// =====================
// Admin Only Routes
// =====================
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getUsers
);

router.delete(
  "/users/:id",
  protect,
  authorizeRoles("admin"),
  deleteUser
);

export default router;