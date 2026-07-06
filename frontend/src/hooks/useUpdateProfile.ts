import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { updateProfile } from "../api/auth";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,

    onSuccess: () => {
      toast.success("Profile updated");

      queryClient.invalidateQueries({
        queryKey: ["me"],
      });
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
