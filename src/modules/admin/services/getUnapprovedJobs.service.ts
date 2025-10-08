import pool from "../../../adepters/postgres/postgres.adepters";

export const getUnapprovedJobsService = async () => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT * FROM jobs WHERE is_approved = false ORDER BY created_at DESC`
    );

    return {
      status: 200,
      message: "Unapproved jobs fetched successfully",
      jobs: result.rows,
    };
  } catch (error) {
    console.error("Error fetching unapproved jobs:", error);
    return { status: 500, message: "Internal server error", jobs: [] };
  } finally {
    client.release();
  }
};
