import express from "express";

import { authMiddleware } from "../middlewares/auth.js";

import {
  getNotifications,
  markNotificationAsRead,
} from "../controllers/notification.js";

const router = express.Router();

router.get("/", authMiddleware, getNotifications);

router.patch(
  "/:id/read",
  authMiddleware,
  markNotificationAsRead,
);

export default router;