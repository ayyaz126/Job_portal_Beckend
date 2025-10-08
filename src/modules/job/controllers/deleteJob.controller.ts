import { Request, Response, NextFunction } from "express";
import { deleteJobService } from "../services/deleteJob.service";

export const deleteJobController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const jobId = req.params.id;
    const user = (req as any).user;

    const result = await deleteJobService(jobId, user.id, user.role);

    if (!result.success) {
      const statusCode = result.status ?? 500; 
      return res.status(statusCode).json({ message: result.message });
    }

    return res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    next(error);
  }
};
