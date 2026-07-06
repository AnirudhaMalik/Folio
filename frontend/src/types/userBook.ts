import type { Book } from "./book";

export interface UserBook {
  id: string;

  readStatus: "TBR" | "READING" | "COMPLETED" | "DNF";

  currentPage: number;

  createdAt: string;
  completedAt: string | null;

  book: Book;
}
