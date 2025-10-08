import { Request, Response, NextFunction } from "express";
import { getLoggedInUserStatsService } from "../services/userStats.service";

export const getLoggedInUserStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;
   

    if (!user?.id) {
      return res.status(400).json({
        message: "User ID not found. Please make sure you are logged in.",
      });
    }

    const stats = await getLoggedInUserStatsService(user.id);

    if (!stats) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Logged-in user stats fetched successfully",
      data: stats,
    });
  } catch (error: any) {
    console.error(" Error in getLoggedInUserStats Controller:", error.message);
    return res.status(500).json({
      success: false,
      message: "Error fetching logged-in user stats",
      error: error.message,
    });
  }
};
