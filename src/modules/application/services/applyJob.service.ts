import pool from "../../../adepters/postgres/postgres.adepters";

export const applyJobService = async (
  userId: number,
  jobId: number,
  resumeUrl: string,
  coverLetter: string
) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `
      INSERT INTO applications (user_id, job_id, resume, cover_letter)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
      `,
      [userId, jobId, resumeUrl, coverLetter]
    );

    return { success: true, application: result.rows[0] };
  } catch (error) {
    return {
      success: false,
      message: "Failed to apply to job",
      error,
    };
  } finally {
    client.release();
  }
};
