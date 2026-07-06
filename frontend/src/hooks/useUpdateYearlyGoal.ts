import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateYearlyGoal } from "../api/auth";

export const useUpdateYearlyGoal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateYearlyGoal,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["me"],
      });
    },
  });
};
