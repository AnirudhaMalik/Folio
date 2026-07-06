import axios from "axios";
import { prisma } from "../lib/prisma.js";
import type { SaveBookParams } from "../types/books.js";

export const searchBooksService = async (query: string) => {
  const response = await axios.get(
    "https://www.googleapis.com/books/v1/volumes",
    {
      params: {
        q: query,
        key: process.env.GOOGLE_BOOKS_API_KEY,
      },
    },
  );

  const books = response.data.items?.map((book: any) => ({
    googleBooksId: book.id,
    title: book.volumeInfo.title,
    author: book.volumeInfo.authors?.join(", ") || "Unknown",
    description: book.volumeInfo.description || "",
    coverImageUrl: book.volumeInfo.imageLinks?.thumbnail || "",
    pageCount: book.volumeInfo.pageCount || null,
    publishedYear: Number(book.volumeInfo.publishedDate?.split("-")[0]) || null,
    averageRating: book.volumeInfo.averageRating || 0,
    categories: book.volumeInfo.categories ?? [],
  }));

  return books || [];
};

export const fetchBookService = async (googleBooksId: string) => {
  const response = await axios.get(
    `https://www.googleapis.com/books/v1/volumes/${googleBooksId}`,
    {
      params: {
        key: process.env.GOOGLE_BOOKS_API_KEY,
      },
    },
  );

  const book = response.data;

  return {
    googleBooksId: book.id,
    title: book.volumeInfo.title,
    author: book.volumeInfo.authors?.join(", ") || "Unknown",
    description: book.volumeInfo.description || "",
    coverImageUrl: book.volumeInfo.imageLinks?.thumbnail || "",
    isbn: book.volumeInfo.industryIdentifiers?.[0]?.identifier || null,
    pageCount: book.volumeInfo.pageCount || null,
    publishedYear: Number(book.volumeInfo.publishedDate?.split("-")[0]) || null,
    averageRating: book.volumeInfo.averageRating || 0,
    categories: book.volumeInfo.categories ?? [],
  };
};

export const saveBookService = async ({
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
}: SaveBookParams) => {
  const existingBook = await prisma.book.findUnique({
    where: {
      googleBooksId,
    },
  });

  if (existingBook) {
    return existingBook;
  }

  const book = await prisma.book.create({
    data: {
      googleBooksId,
      title,
      author,
      description: description ?? null,
      coverImageUrl: coverImageUrl ?? null,
      isbn: isbn ?? null,
      pageCount: pageCount ?? null,
      publishedYear: publishedYear ?? null,
      averageRating: averageRating ?? 0,
      categories: categories ?? [],
    },
  });

  return book;
};
