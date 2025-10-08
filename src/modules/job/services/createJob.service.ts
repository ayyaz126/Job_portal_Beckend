import pool from "../../../adepters/postgres/postgres.adepters";

interface CreateJobInput {
  title: string;
  description: string;
  company: string;
  location: string;
  userId: number;
}

export const createJobService = async ({
  title,
  description,
  company,
  location,
  userId,
}: CreateJobInput) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `INSERT INTO jobs (user_id, title, description, company, location)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [userId, title, description, company, location]
    );

    return result.rows[0];
  } finally {
    client.release();
  }
};
