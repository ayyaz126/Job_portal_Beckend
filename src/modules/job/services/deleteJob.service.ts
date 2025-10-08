import pool from "../../../adepters/postgres/postgres.adepters";

export const deleteJobService = async (jobId: string, userId: number, role: string) => {
  const client = await pool.connect();

  try {
    const result = await client.query(`SELECT * FROM jobs WHERE id = $1`, [jobId]);

    const job = result.rows[0];

    if (!job) {
      return { success: false, status: 404, message: "Job not found" };
    }

    if (job.user_id !== userId && role !== "admin") {
      return { success: false, status: 403, message: "You are not allowed to delete this job" };
    }

    await client.query(`DELETE FROM jobs WHERE id = $1`, [jobId]);

    return { success: true };
  } finally {
    client.release();
  }
};
