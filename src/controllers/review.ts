import type { Request, Response, NextFunction } from "express";
import {
  createReviewService,
  deleteReviewService,
  getBookReviewService,
  getMyReviewService,
  updateReviewService,
} from "../services/review.js";

export const createReview = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { bookId, rating, comment } = req.body;

    if (!bookId) {
      return res.status(400).json({
        message: "Book ID is required",
      });
    }

    if (rating === undefined) {
      return res.status(400).json({
        message: "Rating is required",
      });
    }

    const review = await createReviewService({
      userId: req.user!.userId,
      bookId,
      rating,
      comment,
    });

    return res.status(201).json({
      message: "Review created successfully",
      review,
    });
  } catch (error) {
    next(error);
  }
};

export const getBookReview = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const bookId = req.params.bookId as string;

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

    if (!bookId) {
      return res.status(400).json({
        message: "Book ID is required",
      });
    }

    const result = await getBookReviewService(bookId, page, limit);

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getMyReview = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

    const result = await getMyReviewService(req.user!.userId, page, limit);

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const updateReview = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const reviewId = req.params.reviewId as string;

    const { rating, comment } = req.body;

    if (!reviewId) {
      return res.status(400).json({
        message: "Review ID is required",
      });
    }

    const review = await updateReviewService({
      userId: req.user!.userId,
      reviewId,
      rating,
      comment,
    });

    return res.status(200).json({
      message: "Review updated successfully",
      review,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const reviewId = req.params.reviewId as string;

    if (!reviewId) {
      return res.status(400).json({
        message: "Review ID is required",
      });
    }

    await deleteReviewService({
      userId: req.user!.userId,
      reviewId,
    });

    return res.status(200).json({
      message: "Review deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
