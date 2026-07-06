import { useQuery } from "@tanstack/react-query";
import { searchBooks } from "../api/book";

export const useSearchBooks = (query: string) => {
  return useQuery({
    queryKey: ["search-books", query],
    queryFn: () => searchBooks(query),
    enabled: query.length > 2,
  });
};