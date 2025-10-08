import pool from "../../../adepters/postgres/postgres.adepters";

export const getMonthlyUserSignupsService = async () => {
  const client = await pool.connect();
  try {
    const result = await client.query(`
      SELECT
        DATE_TRUNC('month', created_at) AS month_key,
        TO_CHAR(DATE_TRUNC('month', created_at), 'FMMonth YYYY') AS month_name,
        COUNT(*) AS count
      FROM users
      GROUP BY month_key, month_name
      ORDER BY month_key ASC;
    `);

    return result.rows.map((r: any) => ({
      month: r.month_name.trim(),
      count: Number(r.count),
    }));
  } catch (error: any) {
    console.error(" Error fetching monthly user signups:", error);
    throw new Error("Failed to fetch monthly user signups");
  } finally {
    client.release();
  }
};
