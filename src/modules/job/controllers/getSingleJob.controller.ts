// src/modules/jobs/controllers/getSingleJob.controller.ts
import { Request, Response, NextFunction } from "express";
import { getSingleJobService } from "../services/getSingleJob.service";

export const getSingleJobController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const jobId = req.params.id;

    const result = await getSingleJobService(jobId);

    if (!result.success) {
      return res.status(result.status ?? 500).json({ message: result.message });
    }

    return res.status(200).json({ job: result.job });
  } catch (error) {
    next(error);
  }
};
