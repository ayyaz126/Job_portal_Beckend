import pool from "../../../adepters/postgres/postgres.adepters";

export const getApprovedJobsService = async () => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT * FROM jobs WHERE is_approved = true ORDER BY created_at DESC`
    );

    return {
      status: 200,
      message: "Approved jobs fetched successfully",
      jobs: result.rows,
    };
  } catch (error) {
    console.error("Error fetching approved jobs:", error);
    return { status: 500, message: "Internal server error" };
  } finally {
    client.release();
  }
};
