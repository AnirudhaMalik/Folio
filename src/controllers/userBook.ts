import type { Request, Response, NextFunction } from "express";
import {
  addUserBookService,
  deleteUserBookService,
  getUserBookService,
  getUserBookStatusService,
  searchUserBookService,
  updateUserBookService,
} from "../services/userBook.js";
import type { ReadStatus } from "../generated/prisma/client.js";
import type { UpdateUserBookParams } from "../types/userBook.js";

export const addUserBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { bookId, readStatus } = req.body;

    if (!bookId) {
      return res.status(400).json({
        message: "Book Id is required",
      });
    }

    const userBook = await addUserBookService({
      userId: req.user!.userId,
      bookId,
      readStatus,
    });

    return res.status(201).json({
      message: "Book added successfully",
      userBook,
    });
  } catch (error) {
    next(error);
  }
};

export const searchUserBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const status = req.query.status as
      | "TBR"
      | "READING"
      | "COMPLETED"
      | "DNF"
      | undefined;

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

    const result = await searchUserBookService(
      req.user!.userId,
      status,
      page,
      limit,
    );

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const updateUserBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const bookId = req.params.bookId as string;

    const { readStatus, currentPage } = req.body as {
      readStatus?: ReadStatus;
      currentPage?: number;
    };

    if (!bookId) {
      return res.status(400).json({
        message: "Book ID is required",
      });
    }

    if (readStatus === undefined && currentPage === undefined) {
      return res.status(400).json({
        message: "Nothing to update",
      });
    }

    const params: UpdateUserBookParams = {
      userId: req.user!.userId,
      bookId,
      ...(readStatus !== undefined && { readStatus }),
      ...(currentPage !== undefined && { currentPage }),
    };

    const userBook = await updateUserBookService(params);

    return res.status(200).json({
      message: "Book status updated successfully",
      userBook,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUserBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const bookId = req.params.bookId as string;

    await deleteUserBookService({
      userId: req.user!.userId,
      bookId,
    });

    return res.status(200).json({
      message: "Book removed from library",
    });
  } catch (error) {
    next(error);
  }
};

export const getUserBookStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const googleBooksId = req.params.googleBooksId as string;

    if (!googleBooksId)
      return res.status(400).json({
        message: "Google Id is required",
      });

    const result = await getUserBookStatusService(
      req.user!.userId,
      googleBooksId,
    );

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getUserBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    console.log("BOOK ID:", req.params.bookId);
    const bookId = req.params.bookId as string;

    if (!bookId) {
      return res.status(400).json({
        message: "BookId is required",
      });
    }

    const userBook = await getUserBookService(req.user!.userId, bookId);

    return res.status(200).json({
      userBook,
    });
  } catch (error) {
    next(error);
  }
};
