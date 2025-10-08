import pool from "../../../adepters/postgres/postgres.adepters";

export const getMyJobsService = async (userId: number) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT * FROM jobs WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    );

    return result.rows;
  } finally {
    client.release();
  }
};
