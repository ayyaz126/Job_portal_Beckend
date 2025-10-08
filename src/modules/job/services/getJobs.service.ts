import pool from "../../../adepters/postgres/postgres.adepters";

interface GetJobsParams {
  page: number;
  limit: number;
  location?: string;
  company?: string;
  search?: string;
}

export const getJobsService = async ({
  page,
  limit,
  location,
  company,
  search,
}: GetJobsParams) => {
  const client = await pool.connect();

  try {
    const offset = (page - 1) * limit;
    const values: any[] = [];
    let whereClause = "";

    const filters: string[] = [];

    if (location) {
      filters.push(`location ILIKE $${values.length + 1}`);
      values.push(`%${location}%`);
    }

    if (company) {
      filters.push(`company ILIKE $${values.length + 1}`);
      values.push(`%${company}%`);
    }

    if (search) {
      filters.push(`(title ILIKE $${values.length + 1} OR description ILIKE $${values.length + 1})`);
      values.push(`%${search}%`);
    }

    if (filters.length > 0) {
      whereClause = `WHERE ${filters.join(" AND ")}`;
    }

    const countResult = await client.query(`SELECT COUNT(*) FROM jobs ${whereClause}`, values);
    const total = parseInt(countResult.rows[0].count, 10);

    const jobsResult = await client.query(
      `SELECT * FROM jobs ${whereClause} ORDER BY created_at DESC LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
      [...values, limit, offset]
    );

    return {
      total,
      jobs: jobsResult.rows,
    };
  } finally {
    client.release();
  }
};
