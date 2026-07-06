import express from "express";
import { authMiddleware } from "../middlewares/auth.js";
import {
  createReview,
  deleteReview,
  getBookReview,
  getMyReview,
  updateReview,
} from "../controllers/review.js";

const router = express.Router();

router.post("/", authMiddleware, createReview);
router.get("/book/:bookId", getBookReview);
router.get("/me", authMiddleware, getMyReview);
router.patch("/:reviewId", authMiddleware, updateReview);
router.delete("/:reviewId", authMiddleware, deleteReview);

export default router;
