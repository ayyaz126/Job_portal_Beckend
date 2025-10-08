// src/modules/jobs/controllers/updateJob.controller.ts
import { Request, Response, NextFunction } from "express";
import { updateJobSchema } from "../dto/ job.zod";
import { updateJobService } from "../services/updateJob.service";

export const updateJobController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const jobId = req.params.id;
    const user = (req as any).user;

    const updates = updateJobSchema.parse(req.body);

    const result = await updateJobService(jobId, user.id, user.role, updates);

    if (!result.success) {
      return res.status(result.status ?? 500).json({ message: result.message });
    }

    return res.status(200).json({
      message: "Job updated successfully",
      job: result.job,
    });
  } catch (error) {
    next(error);
  }
};
