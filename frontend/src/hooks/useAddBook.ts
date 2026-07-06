import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { saveBook } from "../api/book";
import { addUserBook } from "../api/userBook";
import type { SearchBook } from "../types/book";
import axios from "axios";

export const useAddBook = () => {
  return useMutation({
    mutationFn: async (book: SearchBook) => {
      const savedBook = await saveBook(book);

      return addUserBook(savedBook.id);
    },

    onSuccess: () => {
      toast.success("Book added to library");
    },

    onError: (error) => {
  if (axios.isAxiosError(error)) {
    toast.error(
      error.response?.data?.message ??
        "Something went wrong",
    );
  } else {
    toast.error("Something went wrong");
  }
}
  });
};