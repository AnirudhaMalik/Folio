import { prisma } from "../lib/prisma.js";
import type {
  CreateReviewParams,
  DeleteReviewParams,
  UpdateReviewParams,
} from "../types/review.js";
import { XPEventType } from "../generated/prisma/client.js";
import { awardXP } from "./gamification/gamificationService.js";
import { XP_VALUES } from "./gamification/constants.js";

export const createReviewService = async ({
  userId,
  bookId,
  rating,
  comment,
}: CreateReviewParams) => {
  const book = await prisma.book.findUnique({
    where: {
      id: bookId,
    },
  });

  if (!book) {
    throw new Error("Book not found");
  }

  if (rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }

  const userBook = await prisma.userBook.findFirst({
    where: {
      userId,
      bookId,
    },
  });

  if (!userBook) {
    throw new Error("Book is not in your library");
  }

  if (userBook.readStatus !== "COMPLETED") {
    throw new Error("You can only review completed books");
  }

  const existingReview = await prisma.review.findFirst({
    where: {
      userId,
      bookId,
    },
  });

  if (existingReview) {
    throw new Error("You have already reviewed this book");
  }

  const review = await prisma.review.create({
    data: {
      userId,
      bookId,
      rating,
      comment: comment ?? null,
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          avatarUrl: true,
        },
      },
      book: true,
    },
  });

  await awardXP({
    userId,
    eventType: XPEventType.WRITE_REVIEW,
    referenceId: review.id,
    xp: XP_VALUES.WRITE_REVIEW,
  });

  return review;
};

export const getBookReviewService = async (
  bookId: string,
  page: number,
  limit: number,
) => {
  const book = await prisma.book.findUnique({
    where: {
      id: bookId,
    },
  });

  if (!book) {
    throw new Error("Book not found");
  }

  const skip = (page - 1) * limit;

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where: {
        bookId,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatarUrl: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    }),

    prisma.review.count({
      where: {
        bookId,
      },
    }),
  ]);

  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    reviews,
  };
};

export const getMyReviewService = async (
  userId: string,
  page: number,
  limit: number,
) => {
  const skip = (page - 1) * limit;

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where: {
        userId,
      },
      include: {
        book: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    }),

    prisma.review.count({
      where: {
        userId,
      },
    }),
  ]);

  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    reviews,
  };
};

export const updateReviewService = async ({
  userId,
  reviewId,
  rating,
  comment,
}: UpdateReviewParams) => {
  const review = await prisma.review.findFirst({
    where: {
      id: reviewId,
    },
  });

  if (!review) {
    throw new Error("Review not found");
  }

  if (rating !== undefined && (rating < 1 || rating > 5)) {
    throw new Error("Rating must be between 1 and 5");
  }

  if (review.userId !== userId) {
    throw new Error("You are not authorized to update this review");
  }

  const updatedReview = await prisma.review.update({
    where: {
      id: reviewId,
    },
    data: {
      ...(rating !== undefined && { rating }),
      ...(comment !== undefined && {
        comment: comment ?? null,
      }),
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          avatarUrl: true,
        },
      },
      book: true,
    },
  });

  return updatedReview;
};

export const deleteReviewService = async ({
  userId,
  reviewId,
}: DeleteReviewParams) => {
  const review = await prisma.review.findUnique({
    where: {
      id: reviewId,
    },
  });

  if (!review) {
    throw new Error("Review not found");
  }

  if (review.userId !== userId) {
    throw new Error("You are not authorized to delete this review");
  }

  await prisma.review.delete({
    where: {
      id: reviewId,
    },
  });

  return;
};
