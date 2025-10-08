import { Request, Response, NextFunction } from "express";
import { getMyApplicationsService } from "../services/getMyApplications.service";

export const getMyApplicationsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;

    const result = await getMyApplicationsService(user.id);

    if (!result.success) {
      return res.status(500).json({ message: result.message });
    }

    res.status(200).json({
      message: "Your job applications",
      applications: result.applications,
    });
  } catch (error) {
    next(error);
  }
};
