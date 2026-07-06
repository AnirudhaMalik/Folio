import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { deleteReview } from "../api/review";

export function useDeleteReview(bookId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteReview,

    onSuccess: () => {
      toast.success("Review deleted");

      queryClient.invalidateQueries({
        queryKey: ["book-reviews", bookId],
      });
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}