import type { UserBook } from "../types/book";

export const currentBook: UserBook = {
  id: "1",
  readStatus: "READING",
  progress: 58,

  book: {
    id: "1",
    title: "Atomic Habits",
    author: "James Clear",
    coverImageUrl:
      "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
  },
};