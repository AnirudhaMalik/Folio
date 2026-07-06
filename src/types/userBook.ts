import type { ReadStatus } from "../generated/prisma/client.js";

export type AddUserBookParams = {
  userId: string;
  bookId: string;
  readStatus?: ReadStatus;
};

export interface UpdateUserBookParams {
  userId: string;
  bookId: string;
  readStatus?: ReadStatus;
  currentPage?: number;
}

export type DeleteUserBookParams = {
  userId: string;
  bookId: string;
};
