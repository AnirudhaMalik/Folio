import { useQuery } from "@tanstack/react-query";
import { getUserStats } from "../api/user";

export const useDashboard = () => {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getUserStats,
  });
};
