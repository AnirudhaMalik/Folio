import { useQuery } from "@tanstack/react-query";
import { getMyReviews } from "../api/review";

export function useMyReviews() {
  return useQuery({
    queryKey: ["my-reviews"],
    queryFn: () => getMyReviews(),
  });
}
