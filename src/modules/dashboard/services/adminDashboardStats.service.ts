import pool from "../../../adepters/postgres/postgres.adepters";

export const getAdminDashboardStatsService = async () => {
  const client = await pool.connect();
  try {
    console.log("Fetching admin dashboard stats...");

    const usersByRole = await client.query(`
      SELECT role, COUNT(*) AS count
      FROM users
      GROUP BY role
    `);

    const jobsByStatus = await client.query(`
      SELECT status, COUNT(*) AS count
      FROM jobs
      GROUP BY status
    `);

    const totalApplications = await client.query(`
      SELECT COUNT(*) AS count FROM applications
    `);

    const latestJobs = await client.query(`
      SELECT id, title, company, created_at, status
      FROM jobs
      ORDER BY created_at DESC
      LIMIT 5
    `);

    console.log("  Dashboard stats fetched");

    return {
      usersByRole: usersByRole.rows,
      jobsByStatus: jobsByStatus.rows,
      totalApplications: parseInt(totalApplications.rows[0].count, 10),
      latestJobs: latestJobs.rows,
    };
  } catch (error: any) {
    console.error(" Error fetching dashboard stats:", error.message);
    throw new Error("Failed to fetch dashboard stats");
  } finally {
    client.release();
  }
};
