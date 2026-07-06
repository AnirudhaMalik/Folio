import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { updateYearlyGoal } from "../api/user";

export const useUpdateGoal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateYearlyGoal,

    onSuccess: () => {
      toast.success("Reading goal updated");

      queryClient.invalidateQueries({
        queryKey: ["me"],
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