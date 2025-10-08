import pool from "../../../adepters/postgres/postgres.adepters";

export const getAdminDashboardTotalsService = async () => {
  const client = await pool.connect();
  try {
   
    const totalUsersResult = await client.query(`SELECT COUNT(*) AS count FROM users`);
    const totalUsers = parseInt(totalUsersResult.rows[0].count, 10);


    const totalJobsResult = await client.query(`SELECT COUNT(*) AS count FROM jobs`);
    const totalJobs = parseInt(totalJobsResult.rows[0].count, 10);

 
    const totalApplicationsResult = await client.query(`SELECT COUNT(*) AS count FROM applications`);
    const totalApplications = parseInt(totalApplicationsResult.rows[0].count, 10);

    return {
      totalUsers,
      totalJobs,
      totalApplications,
    };
  } catch (error: any) {
    console.error(" Error fetching dashboard totals:", error.message);
    throw new Error("Failed to fetch dashboard totals");
  } finally {
    client.release();
  }
};
