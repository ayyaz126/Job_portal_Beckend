import { Request, Response, NextFunction } from "express";
import { createJobSchema } from "../dto/ job.zod";
import { createJobService } from "../services/createJob.service";
import { sendEmail } from "../../../utils/mailer.util";

export const createJobController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;

    if (!["recruiter", "admin"].includes(user.role)) {
      return res.status(403).json({ message: "Only recruiters or admins can post jobs" });
    }

    const jobData = createJobSchema.parse(req.body);

    const job = await createJobService({
      ...jobData,
      userId: user.id,
    });
  
    await sendEmail({
      to: "admin@jobportal.com", 
      subject: " New Job Posted!",
      html: `
        <h2>New Job Posted</h2>
        <p><strong>Employer:</strong> ${user.name} (${user.email})</p>
        <p><strong>Job Title:</strong> ${job.title}</p>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Location:</strong> ${job.location}</p>
      `,
    });

    return res.status(201).json({
      message: "Job posted successfully",
      job,
    });
  } catch (error) {
    next(error);
  }
};