import { Request, Response, NextFunction } from "express";
import { getAdminDashboardStatsService } from "../services/adminDashboardStats.service";

export const getAdminDashboardStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const stats = await getAdminDashboardStatsService();
    return res.status(200).json({
      message: "Admin dashboard stats fetched successfully",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};
