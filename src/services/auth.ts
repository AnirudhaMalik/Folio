import jwt from "jsonwebtoken";
import type { RegisterUserParams, LoginUserParams } from "../types/auth.js";

import { prisma } from "../lib/prisma.js";
import bcrypt from "bcrypt";

export const registerUserService = async ({
  username,
  email,
  password,
}: RegisterUserParams) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { username }],
    },
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      username,
      email,
      hashedPassword,
    },
    select: {
      id: true,
      username: true,
      email: true,
      createdAt: true,
    },
  });

  await prisma.userStats.create({
    data: {
      userId: user.id,
    },
  });

  return user;
};

export const loginUserService = async ({
  email,
  password,
}: LoginUserParams) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isPassword = await bcrypt.compare(password, user.hashedPassword);
  if (!isPassword) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" },
  );

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
  };
};

export const getUserService = async (userId: string) => {
  return prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      username: true,
      email: true,
      avatarUrl: true,
      bio: true,
      yearlyGoal: true,
      createdAt: true,
    },
  });
};

export const updateYearlyGoalService = async (
  userId: string,
  yearlyGoal: number,
) => {
  return prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      yearlyGoal,
    },
  });
};

export const updateProfileService = async (
  userId: string,
  data: {
    bio?: string;
    avatarUrl?: string;
  },
) => {
  return prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      ...(data.bio !== undefined && { bio: data.bio }),
      ...(data.avatarUrl !== undefined && {
        avatarUrl: data.avatarUrl,
      }),
    },
  });
};
