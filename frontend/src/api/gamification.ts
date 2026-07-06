import { api } from "../lib/axios";

export const getGamificationStats = async () => {
  const response = await api.get("/users/gamification");
  return response.data;
};
