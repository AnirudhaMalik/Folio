import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  updateReview,
  type UpdateReviewPayload,
} from "../api/review";

export function useUpdateReview(bookId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateReviewPayload) =>
      updateReview(payload),

    onSuccess: () => {
      toast.success("Review updated");

      queryClient.invalidateQueries({
        queryKey: ["book-reviews", bookId],
      });
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}