import pool from "../../../adepters/postgres/postgres.adepters";

interface Application {
  id: number;
  user_id: number;
  job_id: number;
  created_at: Date;
}

interface ServiceResponse {
  success: boolean;
  applications?: Application[];
  message?: string;
  error?: unknown;
}

export const getMyApplicationsService = async (
  userId: number
): Promise<ServiceResponse> => {
  const client = await pool.connect();

  try {
    const query = `
      SELECT * FROM applications
      WHERE user_id = $1
      ORDER BY created_at DESC
    `;
    const result = await client.query<Application>(query, [userId]);

    return {
      success: true,
      applications: result.rows,
    };
  } catch (error) {
    console.error("Error fetching applications:", error);
    return {
      success: false,
      message: "Failed to fetch applications",
      error,
    };
  } finally {
    client.release();
  }
};
