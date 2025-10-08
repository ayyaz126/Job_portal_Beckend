import { Request, Response, NextFunction } from "express";
import { getJobsQuerySchema } from "../dto/ job.zod";
import { getJobsService } from "../services/getJobs.service";

export const getJobsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const parsedQuery = getJobsQuerySchema.parse(req.query);

    const page = parseInt(parsedQuery.page || "1", 10);
    const limit = parseInt(parsedQuery.limit || "10", 10);

    const { location, company, search } = parsedQuery;

    const { total, jobs } = await getJobsService({
      page,
      limit,
      location,
      company,
      search,
    });

    res.status(200).json({
      message: "Jobs fetched successfully",
      total,
      page,
      limit,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};
