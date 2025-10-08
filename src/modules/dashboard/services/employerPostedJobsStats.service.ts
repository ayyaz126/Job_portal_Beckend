import pool from "../../../adepters/postgres/postgres.adepters";

export const getEmployerPostedJobsStatsService = async (employerId: number) => {
  const client = await pool.connect();
  try {
    const query = `
      SELECT 
        status,
        COUNT(*) AS count
      FROM jobs
      WHERE user_id = $1
      GROUP BY status
      ORDER BY status ASC;
    `;

    const values = [employerId];

    const result = await client.query(query, values);

    return result.rows.map((row) => ({
      status: row.status,
      count: Number(row.count),
    }));
  } catch (error: any) {
    console.error(" Error fetching employer posted jobs stats:", error);
    throw new Error("Failed to fetch employer posted jobs stats");
  } finally {
    client.release();
  }
};
