import express from "express";
import {
  getUser,
  loginUser,
  logoutUser,
  registerUser,
  updateProfile,
  updateYearlyGoal,
} from "../controllers/auth.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", authMiddleware, getUser);
router.put("/me/goal", authMiddleware, updateYearlyGoal);
router.patch("/profile", authMiddleware, updateProfile);
router.post("/logout", logoutUser);

export default router;
