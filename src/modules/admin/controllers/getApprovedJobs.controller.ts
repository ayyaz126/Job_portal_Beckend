import { Request, Response, NextFunction } from "express";
import { getApprovedJobsService } from "../services/getApprovedJobs.service";

export const getApprovedJobsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await getApprovedJobsService();

    return res.status(result.status || 500).json({
      message: result.message,
      jobs: result.jobs,
    });
  } catch (error) {
    next(error);
  }
};
