import { useQuery } from "@tanstack/react-query";
import { getGamificationStats } from "../api/gamification";

export function useGamificationStats() {
  return useQuery({
    queryKey: ["gamification-stats"],
    queryFn: getGamificationStats,
  });
}
