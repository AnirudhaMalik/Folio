import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { updateUserBook } from "../api/userBook";

export const useUpdateUserBook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      bookId,
      data,
    }: {
      bookId: string;
      data: {
        readStatus?: string;
        currentPage?: number;
      };
    }) => updateUserBook(bookId, data),

    onSuccess: (_, variables) => {
      toast.success("Book updated successfully");

      queryClient.invalidateQueries({
        queryKey: ["user-book", variables.bookId],
      });

      queryClient.invalidateQueries({
        queryKey: ["user-books"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard-stats"],
      });
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};