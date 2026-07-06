import { useQuery } from "@tanstack/react-query";
import { getUserBook, getUserBooks } from "../api/userBook";

export const useUserBooks = (status?: string) => {
  return useQuery({
    queryKey: ["user-books", status],
    queryFn: () => getUserBooks(status),
  });
};

export const useUserBook = (bookId: string) => {
  return useQuery({
    queryKey: ["user-book", bookId],
    queryFn: () => getUserBook(bookId),
    enabled: !!bookId,
    
  });
};
