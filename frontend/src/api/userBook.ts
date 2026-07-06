import { api } from "../lib/axios";
import type { UserBook } from "../types/userBook";

export interface UserBooksResponse {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  userBooks: UserBook[];
}

export const addUserBook = async (bookId: string, readStatus = "TBR") => {
  const response = await api.post("/user-books", {
    bookId,
    readStatus,
  });

  return response.data.userBook;
};

export const getUserBooks = async (
  status?: string,
): Promise<UserBooksResponse> => {
  const response = await api.get("/user-books", {
    params: { status },
  });

  return response.data;
};

export const getUserBook = async (bookId: string) => {
  const response = await api.get(`/user-books/${bookId}`);

  return response.data.userBook;
};

export const updateUserBook = async (
  bookId: string,
  data: {
    readStatus?: string;
    currentPage?: number;
  },
) => {
  const response = await api.put(`/user-books/${bookId}`, data);

  return response.data.userBook;
};


