
import pool from "../../../adepters/postgres/postgres.adepters";

export const getMonthlyJobApplicationsStatsService = async () => {
  const client = await pool.connect();
  try {
    const query = `
      SELECT 
        TO_CHAR(created_at, 'Month YYYY') AS month,
        COUNT(*) AS count
      FROM applications
      GROUP BY month
      ORDER BY MIN(created_at) ASC;
    `;

    const result = await client.query(query);

    return result.rows.map((row) => ({
      month: row.month.trim(), 
      count: Number(row.count),
    }));
  } catch (error: any) {
    console.error(" Error fetching monthly job applications stats:", error);
    throw new Error("Failed to fetch monthly job applications stats");
  } finally {
    client.release();
  }
};
