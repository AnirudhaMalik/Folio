import { api } from "../lib/axios";

export const login = async (email: string, password: string) => {
  const response = await api.post("/auth/login", {
    email,
    password,
  });
  return response.data;
};

export const register = async (
  username: string,
  email: string,
  password: string,
) => {
  const response = await api.post("/auth/register", {
    username,
    email,
    password,
  });
  return response.data;
};

export const getMe = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

export const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

export const updateYearlyGoal = async (yearlyGoal: number) => {
  const response = await api.put("/auth/me/goal", {
    yearlyGoal,
  });

  return response.data;
};

export const updateProfile = async (data: {
  bio?: string;
  avatarUrl?: string;
}) => {
  const response = await api.patch("/auth/profile", data);

  return response.data;
};
