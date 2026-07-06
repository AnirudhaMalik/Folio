import type {
  AddUserBookParams,
  DeleteUserBookParams,
  UpdateUserBookParams,
} from "../types/userBook.js";
import { prisma } from "../lib/prisma.js";
import type { ReadStatus } from "../generated/prisma/client.js";
import { XPEventType } from "../generated/prisma/client.js";
import { awardXP } from "./gamification/gamificationService.js";
import { XP_VALUES } from "./gamification/constants.js";

export const addUserBookService = async ({
  userId,
  bookId,
  readStatus,
}: AddUserBookParams) => {
  const book = await prisma.book.findUnique({
    where: {
      id: bookId,
    },
  });

  if (!book) {
    throw new Error("Book not found");
  }

  const existingUserBook = await prisma.userBook.findFirst({
    where: {
      userId,
      bookId,
    },
  });

  if (existingUserBook) {
    throw new Error("Book already exists in your library");
  }

  const userBook = await prisma.userBook.create({
    data: {
      userId,
      bookId,
      readStatus: readStatus ?? "TBR",
      startedAt: readStatus === "READING" ? new Date() : null,
      completedAt: readStatus === "COMPLETED" ? new Date() : null,
    },
    include: {
      book: true,
    },
  });

  await awardXP({
    userId,
    eventType: XPEventType.ADD_BOOK,
    referenceId: userBook.id,
    xp: XP_VALUES.ADD_BOOK,
  });

  return userBook;
};

export const searchUserBookService = async (
  userId: string,
  readStatus: ReadStatus | undefined,
  page: number,
  limit: number,
) => {
  const skip = (page - 1) * limit;

  const where = {
    userId,
    ...(readStatus && { readStatus }),
  };

  const [userBooks, total] = await Promise.all([
    prisma.userBook.findMany({
      where,
      include: {
        book: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    }),

    prisma.userBook.count({
      where,
    }),
  ]);

  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    userBooks,
  };
};

export const updateUserBookService = async ({
  userId,
  bookId,
  readStatus,
  currentPage,
}: UpdateUserBookParams) => {
  const userBook = await prisma.userBook.findFirst({
    where: {
      userId,
      bookId,
    },
    include: {
      book: true,
    },
  });

  if (!userBook) {
    throw new Error("Book not found in your library");
  }

  const isCompletingBook =
    userBook.readStatus !== "COMPLETED" && readStatus === "COMPLETED";

  let updatedCurrentPage = currentPage;

  if (readStatus === "COMPLETED") {
    updatedCurrentPage = userBook.book.pageCount ?? currentPage;
  }

  if (readStatus === "TBR") {
    updatedCurrentPage = 0;
  }

  const isUpdatingProgress =
    updatedCurrentPage !== undefined &&
    updatedCurrentPage > userBook.currentPage;

  let startedAt = userBook.startedAt;
  let completedAt = userBook.completedAt;

  if (readStatus === "READING" && !startedAt) {
    startedAt = new Date();
  }

  if (readStatus === "COMPLETED") {
    completedAt = new Date();

    if (!startedAt) {
      startedAt = new Date();
    }
  }

  if (userBook.readStatus === "COMPLETED" && readStatus !== "COMPLETED") {
    completedAt = null;
  }

  const updatedUserBook = await prisma.userBook.update({
    where: {
      id: userBook.id,
    },
    data: {
      ...(readStatus && { readStatus }),
      ...(updatedCurrentPage !== undefined && {
        currentPage: updatedCurrentPage,
      }),
      startedAt,
      completedAt,
    },
    include: {
      book: true,
    },
  });

  if (isCompletingBook) {
    await awardXP({
      userId,
      eventType: XPEventType.COMPLETE_BOOK,
      referenceId: userBook.id,
      xp: XP_VALUES.COMPLETE_BOOK,
    });
  }

  if (isUpdatingProgress) {
    await awardXP({
      userId,
      eventType: XPEventType.UPDATE_PROGRESS,
      referenceId: `${userBook.id}-${updatedCurrentPage}`,
      xp: XP_VALUES.UPDATE_PROGRESS,
    });
  }

  return updatedUserBook;
};

export const deleteUserBookService = async ({
  userId,
  bookId,
}: DeleteUserBookParams) => {
  const userBook = await prisma.userBook.findFirst({
    where: {
      userId,
      bookId,
    },
  });

  if (!userBook) {
    throw new Error("Book not found in your library");
  }

  await prisma.userBook.delete({
    where: {
      id: userBook.id,
    },
  });
  return;
};

export const getUserBookStatusService = async (
  userId: string,
  googleBooksId: string,
) => {
  const userBook = await prisma.userBook.findFirst({
    where: {
      userId,
      book: {
        googleBooksId,
      },
    },
    select: {
      bookId: true,
      readStatus: true,
    },
  });

  if (!userBook) {
    return {
      exists: false,
    };
  }

  return {
    exists: true,
    bookId: userBook.bookId,
    readStatus: userBook.readStatus,
  };
};

export const getUserBookService = async (userId: string, bookId: string) => {
  const userBook = await prisma.userBook.findFirst({
    where: {
      userId,
      bookId,
    },
    include: {
      book: true,
    },
  });

  if (!userBook) {
    throw new Error("Book not found");
  }

  return userBook;
};
