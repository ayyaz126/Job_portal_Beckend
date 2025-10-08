import { Request, Response, NextFunction } from "express";
import { approveJobService } from "../services/approveJob.service";

export const approveJobController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const jobId = parseInt(req.params.jobId);

    if (isNaN(jobId)) {
      return res.status(400).json({ message: "Invalid job ID" });
    }

    const result = await approveJobService(jobId);

    return res.status(result.status || 500).json({
      message: result.message,
      job: result.job,
    });
  } catch (error) {
    next(error);
  }
};
