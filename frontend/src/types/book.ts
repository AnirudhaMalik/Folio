export type ReadStatus = "TBR" | "READING" | "COMPLETED" | "DNF";

export interface Book {
  id: string;
  title: string;
  author: string;
  coverImageUrl: string | null;
  averageRating?: number;

  pageCount?: number | null;
  categories: string[];
}

export interface UserBook {
  id: string;
  book: Book;
  readStatus: ReadStatus;
  progress: number;
}

export interface SearchBook {
  googleBooksId: string;
  title: string;
  author: string;
  description?: string;
  coverImageUrl?: string;
  pageCount?: number;
  publishedYear?: number;
  averageRating?: number;
}
