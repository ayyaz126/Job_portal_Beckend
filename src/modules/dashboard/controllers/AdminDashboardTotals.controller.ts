import { Request, Response, NextFunction } from "express";
import { getAdminDashboardTotalsService } from "../services/AdminDashboardTotals.service";

export const getAdminDashboardTotals = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const totals = await getAdminDashboardTotalsService();
    return res.status(200).json({
      message: "Admin dashboard totals fetched successfully",
      data: totals,
    });
  } catch (error) {
    next(error);
  }
};
