import type { Request, Response, NextFunction } from "express";
import {
  getGamificationStatsService,
  getUserStatsService,
} from "../services/user.js";

export const getGamificationStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stats = await getGamificationStatsService(req.user!.userId);

    return res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};

export const getUserStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stats = await getUserStatsService(req.user!.userId);

    return res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};
