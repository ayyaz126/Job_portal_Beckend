import { Request, Response, NextFunction } from "express";
import { getEmployerPostedJobsStatsService } from "../services/employerPostedJobsStats.service";

export const getEmployerPostedJobsStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    console.log(
      " getEmployerPostedJobsStats - req.user =",
      JSON.stringify((req as any).user, null, 2)
    );

    const user = (req as any).user;

    if (!user?.id) {
      return res.status(400).json({
        message: "User ID not found. Please make sure you are logged in.",
      });
    }

    const userId = user.id; 
    const stats = await getEmployerPostedJobsStatsService(userId);

    return res.status(200).json({
      message: "Employer posted jobs stats fetched successfully",
      data: stats,
    });
  } catch (error: any) {
    console.error(" Error in getEmployerPostedJobsStats:", error.message);
    next(error);
  }
};
