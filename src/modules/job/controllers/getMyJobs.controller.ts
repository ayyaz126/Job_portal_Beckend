// src/modules/jobs/controllers/getMyJobs.controller.ts
import { Request, Response, NextFunction } from "express";
import { getMyJobsService } from "../services/getMyJobs.service";

export const getMyJobsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;

    const jobs = await getMyJobsService(user.id);

    return res.status(200).json({
      message: "Your posted jobs",
      jobs,
    });
  } catch (error) {
    next(error);
  }
};
