import type { Request, Response, NextFunction } from "express";
import {
  fetchBookService,
  saveBookService,
  searchBooksService,
} from "../services/books.js";

export const searchBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.query.q as string;

    if (!query) {
      return res.status(400).json({
        message: "Search Query required",
      });
    }

    const books = await searchBooksService(query);

    return res.status(200).json({
      books,
    });
  } catch (error) {
    next(error);
  }
};

export const fetchBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const googleBooksId = req.params.googleBooksId as string;

    if (!googleBooksId) {
      return res.status(400).json({
        message: "Book Id is required",
      });
    }

    const book = await fetchBookService(googleBooksId);

    return res.status(200).json({
      book,
    });
  } catch (error) {
    next(error);
  }
};

export const saveBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      googleBooksId,
      title,
      author,
      description,
      coverImageUrl,
      isbn,
      pageCount,
      publishedYear,
      averageRating,
      categories,
    } = req.body;

    if (!googleBooksId || !title || !author) {
      return res.status(400).json({
        message: "Required fields missing",
      });
    }

    const book = await saveBookService({
      googleBooksId,
      title,
      author,
      description,
      coverImageUrl,
      isbn,
      pageCount,
      publishedYear,
      averageRating,
      categories,
    });
    return res.status(201).json({
      message: "Book saved successfully",
      book,
    });
  } catch (error) {
    next(error);
  }
};
