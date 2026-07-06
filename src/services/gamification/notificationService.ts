import { prisma } from "../../lib/prisma.js";
import { NotificationType } from "../../generated/prisma/client.js";

export const createNotification = async (
  userId: string,
  type: NotificationType,
  message: string,
) => {
  return prisma.notification.create({
    data: {
      userId,
      type,
      message,
    },
  });
};
