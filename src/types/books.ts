export type SaveBookParams = {
  googleBooksId: string;
  title: string;
  author: string;
  description?: string;
  coverImageUrl?: string;
  isbn?: string;
  pageCount?: number;
  publishedYear?: number;
  averageRating?: number;
  categories?: string[];
};