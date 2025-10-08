import pool from "../../../adepters/postgres/postgres.adepters";

export const getSingleJobService = async (jobId: string) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT * FROM jobs WHERE id = $1`,
      [jobId]
    );

    const job = result.rows[0];

    if (!job) {
      return { success: false, status: 404, message: "Job not found" };
    }

    return { success: true, job };
  } finally {
    client.release();
  }
};
