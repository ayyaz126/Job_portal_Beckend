import { Request, Response, NextFunction } from "express";
import { applyJobSchema } from "../dto/applyJob.zod";
import { applyJobService } from "../services/applyJob.service";
import pool from "../../../adepters/postgres/postgres.adepters";
import { sendEmail } from "../../../utils/mailer.util";

export const applyJobController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;
    const jobId = parseInt(req.params.jobId);

    const { coverLetter } = applyJobSchema.parse(req.body);
    const file = req.file as Express.Multer.File;

    if (!file || !file.path) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    const resumeUrl = file.path;

    const result = await applyJobService(
      user.id,
      jobId,
      resumeUrl,
      coverLetter
    );

    if (!result.success) {
      return res.status(500).json({ message: result.message });
    }

    const client = await pool.connect();
    const jobQuery = await client.query(
      `
      SELECT jobs.title, users.email AS employer_email, users.username AS employer_name
      FROM jobs
      JOIN users ON jobs.user_id = users.id
      WHERE jobs.id = $1
      `,
      [jobId]
    );``
    client.release();

    if (jobQuery.rowCount === 0) {
      return res.status(404).json({ message: "Job not found" });
    }

    const { title, employer_email, employer_name } = jobQuery.rows[0];

    await sendEmail({
      to: employer_email,
      subject: ` New Application for ${title}`,
      html: `
        <h2>New Job Application Received</h2>
        <p><strong>Job:</strong> ${title}</p>
        <p><strong>From:</strong> ${user.username} (${user.email})</p>
        <p><strong>Cover Letter:</strong></p>
        <p>${coverLetter}</p>
        <p><strong>Resume:</strong> <a href="${resumeUrl}" target="_blank">View Resume</a></p>
      `,
    });

    return res.status(201).json({
      message: "Applied to job successfully",
      application: result.application,
    });
  } catch (error) {
    next(error);
  }
};
