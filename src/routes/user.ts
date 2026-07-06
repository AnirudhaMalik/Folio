import express from "express";
import { authMiddleware } from "../middlewares/auth.js";
import { getGamificationStats, getUserStats } from "../controllers/user.js";

const router = express.Router();

router.get("/me/stats", authMiddleware, getUserStats);
router.get("/gamification", authMiddleware, getGamificationStats);

export default router;
