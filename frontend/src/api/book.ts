import { api } from "../lib/axios";

export const searchBooks = async (query: string) => {
  const response = await api.get("/books/search", {
    params: {
      q: query,
    },
  });

  return response.data.books;
};

export const saveBook = async (book: {
  googleBooksId: string;
  title: string;
  author: string;
  description?: string;
  coverImageUrl?: string;
  pageCount?: number;
  publishedYear?: number;
  averageRating?: number;
}) => {
  const response = await api.post("/books/save", book);

  return response.data.book;
};
