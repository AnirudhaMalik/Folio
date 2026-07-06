import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  createReview,
  type CreateReviewPayload,
} from "../api/review";

export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateReviewPayload) =>
      createReview(payload),

    onSuccess: (_, variables) => {
      toast.success("Review submitted");

      queryClient.invalidateQueries({
        queryKey: ["book-reviews", variables.bookId],
      });
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}