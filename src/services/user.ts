import { prisma } from "../lib/prisma.js";

import { getLevelFromXP } from "./gamification/levelService.js";
import { LEVELS } from "./gamification/constants.js";

export const getGamificationStatsService = async (userId: string) => {
  const stats = await prisma.userStats.findUnique({
    where: {
      userId,
    },
  });

  if (!stats) {
    throw new Error("User stats not found");
  }

  const currentLevel = getLevelFromXP(stats.totalXP);

  const nextLevel =
    LEVELS.find((level) => level.level === currentLevel.level + 1) ?? null;

  return {
    totalXP: stats.totalXP,
    currentLevel: stats.currentLevel,
    currentStreak: stats.currentStreak,
    longestStreak: stats.longestStreak,

    levelTitle: currentLevel.title,

    nextLevelXP: nextLevel?.xp ?? null,
  };
};

export const getUserStatsService = async (userId: string) => {
  const [tbr, reading, completed, dnf, reviews] = await Promise.all([
    prisma.userBook.count({
      where: {
        userId,
        readStatus: "TBR",
      },
    }),

    prisma.userBook.count({
      where: {
        userId,
        readStatus: "READING",
      },
    }),

    prisma.userBook.count({
      where: {
        userId,
        readStatus: "COMPLETED",
      },
    }),

    prisma.userBook.count({
      where: {
        userId,
        readStatus: "DNF",
      },
    }),
    prisma.review.count({
      where: {
        userId,
      },
    }),
  ]);

  const totalBooks = tbr + reading + completed + dnf;

  return {
    tbr,
    reading,
    completed,
    dnf,
    reviews,
    totalBooks,
  };
};
