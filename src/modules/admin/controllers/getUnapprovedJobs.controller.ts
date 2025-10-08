import { Request, Response, NextFunction } from "express";
import { getUnapprovedJobsService } from "../services/getUnapprovedJobs.service";

export const getUnapprovedJobsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await getUnapprovedJobsService();

    return res.status(result.status).json({
      message: result.message,
      jobs: result.jobs,
    });
  } catch (error) {
    next(error);
  }
};
