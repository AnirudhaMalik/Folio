import type { Request, Response, NextFunction } from "express";

import {
  getNotificationsService,
  markNotificationAsReadService,
} from "../services/notification.js";

export const getNotifications = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const notifications = await getNotificationsService(req.user!.userId);

    return res.status(200).json(notifications);
  } catch (error) {
    next(error);
  }
};

export const markNotificationAsRead = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const notificationId = req.params.id;

    if (!notificationId || Array.isArray(notificationId)) {
      return res.status(400).json({
        message: "Invalid notification id",
      });
    }

    const notification = await markNotificationAsReadService(
      req.user!.userId,
      notificationId,
    );

    return res.status(200).json(notification);
  } catch (error) {
    next(error);
  }
};
