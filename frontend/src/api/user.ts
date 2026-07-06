import { api } from "../lib/axios";

export const getUserStats = async () => {
  const response = await api.get("/users/me/stats");

  return response.data;
};

export const updateYearlyGoal = async (yearlyGoal: number) => {
  const response = await api.patch("/users/me/goal", {
    yearlyGoal,
  });

  return response.data;
};
