import pool from "../../../adepters/postgres/postgres.adepters";

export const updateJobService = async (
  jobId: string,
  userId: number,
  role: string,
  updates: Partial<{
    title: string;
    description: string;
    company: string;
    location: string;
  }>
) => {
  const client = await pool.connect();

  try {
    const existingJob = await client.query(`SELECT * FROM jobs WHERE id = $1`, [
      jobId,
    ]);

    const job = existingJob.rows[0];

    if (!job) {
      return { success: false, status: 404, message: "Job not found" };
    }

    if (job.user_id !== userId && role !== "admin") {
      return {
        success: false,
        status: 403,
        message: "Unauthorized to update this job",
      };
    }

    const fields = Object.keys(updates);
    const values = Object.values(updates);

    if (fields.length === 0) {
      return {
        success: false,
        status: 400,
        message: "No fields provided for update",
      };
    }

    const setClause = fields
      .map((field, index) => `${field} = $${index + 1}`)
      .join(", ");

    const updateQuery = `
      UPDATE jobs
      SET ${setClause}
      WHERE id = $${fields.length + 1}
      RETURNING *
    `;

    const result = await client.query(updateQuery, [...values, jobId]);

    return { success: true, job: result.rows[0] };
  } finally {
    client.release();
  }
};
