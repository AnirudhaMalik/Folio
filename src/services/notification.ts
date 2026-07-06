import { prisma } from "../lib/prisma.js";

export const getNotificationsService = async (userId: string) => {
  return prisma.notification.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const markNotificationAsReadService = async (
  userId: string,
  notificationId: string,
) => {
  return prisma.notification.update({
    where: {
      id: notificationId,
      userId,
    },
    data: {
      isRead: true,
    },
  });
};