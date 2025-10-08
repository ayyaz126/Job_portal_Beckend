import pool from "../../../adepters/postgres/postgres.adepters";
import { sendEmail } from "../../../utils/mailer.util"; 

export const approveJobService = async (jobId: number) => {
  const client = await pool.connect();

  try {
    
    const jobResult = await client.query(
      `SELECT jobs.*, users.email AS employer_email
       FROM jobs
       JOIN users ON jobs.user_id = users.id
       WHERE jobs.id = $1`,
      [jobId]
    );

    const job = jobResult.rows[0];

    if (!job) {
      return { status: 404, message: "Job not found" };
    }

    
    const updateResult = await client.query(
      `UPDATE jobs SET is_approved = true WHERE id = $1 RETURNING *`,
      [jobId]
    );

    const updatedJob = updateResult.rows[0];
  
    await sendEmail({
      to: job.employer_email,
      subject: ` Your Job Has Been Approved`,
      html: `
        <h2>Your Job Posting Has Been Approved</h2>
        <p><strong>Title:</strong> ${updatedJob.title}</p>
        <p><strong>Company:</strong> ${updatedJob.company}</p>
        <p><strong>Location:</strong> ${updatedJob.location}</p>
        <p>Your job is now visible to job seekers on the platform.</p>
      `,
    });

    return {
      status: 200,
      message: "Job approved successfully and email sent to employer",
      job: updatedJob,
    };
  } catch (error) {
    console.error("Error approving job:", error);
    return { status: 500, message: "Internal server error" };
  } finally {
    client.release();
  }
};
