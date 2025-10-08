import { Request, Response, NextFunction } from "express";
import { getMonthlyUserSignupsService } from "../services/adminDashboardSignups.service";

export const getMonthlyUserSignups = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const stats = await getMonthlyUserSignupsService();

    return res.status(200).json({
      message: "Monthly user signups fetched successfully",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

  