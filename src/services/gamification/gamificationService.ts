import { prisma } from "../../lib/prisma.js";
import {
  NotificationType,
  XPEventType,
} from "../../generated/prisma/client.js";
import { getLevelFromXP } from "./levelService.js";
import { createNotification } from "./notificationService.js";

interface AwardXPParams {
  userId: string;
  eventType: XPEventType;
  referenceId: string;
  xp: number;
}

export const awardXP = async ({
  userId,
  eventType,
  referenceId,
  xp,
}: AwardXPParams) => {
  const existingEvent = await prisma.xPEvent.findFirst({
    where: {
      userId,
      eventType,
      referenceId,
    },
  });

  if (existingEvent) {
    return false;
  }

  await prisma.xPEvent.create({
    data: {
      userId,
      eventType,
      referenceId,
      xpAwarded: xp,
    },
  });

  const stats = await prisma.userStats.findUnique({
    where: {
      userId,
    },
  });

  if (!stats) {
    return false;
  }

  const oldLevel = stats.currentLevel;
  const totalXP = stats.totalXP + xp;

  const levelInfo = getLevelFromXP(totalXP);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let currentStreak = stats.currentStreak;
  let longestStreak = stats.longestStreak;

  if (!stats.lastActivityDate) {
    currentStreak = 1;
  } else {
    const lastActivity = new Date(stats.lastActivityDate);

    lastActivity.setHours(0, 0, 0, 0);

    const diffDays = Math.floor(
      (today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (diffDays === 0) {
      // Same day → keep streak unchanged
    } else if (diffDays === 1) {
      currentStreak += 1;
    } else {
      currentStreak = 1;
    }
  }

  longestStreak = Math.max(longestStreak, currentStreak);

  await prisma.userStats.update({
    where: {
      userId,
    },
    data: {
      totalXP,
      currentLevel: levelInfo.level,
      currentStreak,
      longestStreak,
      lastActivityDate: today,
    },
  });

  if ([3, 7, 30, 100].includes(currentStreak)) {
    await createNotification(
      userId,
      NotificationType.STREAK_MILESTONE,
      `🔥 ${currentStreak}-day reading streak achieved!`,
    );
  }

  if (levelInfo.level > oldLevel) {
    await createNotification(
      userId,
      NotificationType.LEVEL_UP,
      `You reached Level ${levelInfo.level} — ${levelInfo.title}!`,
    );
  }

  return true;
};
