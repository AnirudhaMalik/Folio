import type { Request, Response, NextFunction } from "express";
import {
  getUserService,
  loginUserService,
  registerUserService,
  updateProfileService,
  updateYearlyGoalService,
} from "../services/auth.js";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const user = await registerUserService({ username, email, password });

    return res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        message: "All fields are mandatory",
      });

    const data = await loginUserService({ email, password });

    res.cookie("token", data.token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      user: data.user,
    });
  } catch (error) {
    next(error);
  }
};

export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await getUserService(req.user!.userId);

    return res.status(200).json({
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const logoutUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    res.clearCookie("token");

    return res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    next(error);
  }
};

export const updateYearlyGoal = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { yearlyGoal } = req.body;

    const user = await updateYearlyGoalService(req.user!.userId, yearlyGoal);

    return res.status(200).json({
      message: "Goal updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { bio, avatarUrl } = req.body;

    const user = await updateProfileService(req.user!.userId, {
      bio,
      avatarUrl,
    });

    return res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};
