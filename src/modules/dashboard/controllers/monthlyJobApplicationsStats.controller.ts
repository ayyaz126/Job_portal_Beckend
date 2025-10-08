import { Request, Response, NextFunction } from "express";
import { getMonthlyJobApplicationsStatsService } from "../services/monthlyJobApplicationsStats.service";

export const getMonthlyJobApplicationsStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const stats = await getMonthlyJobApplicationsStatsService();

    return res.status(200).json({
      message: "Monthly job applications stats fetched successfully",
      data: stats,
    });
  } catch (error: any) {
    console.error(" Error in getMonthlyJobApplicationsStats:", error.message);
    next(error);
  }
};
