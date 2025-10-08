import pool from "../../../adepters/postgres/postgres.adepters";

export const getLoggedInUserStatsService = async (userId: number) => {
  console.log(" Fetching user stats for ID:", userId);

  const client = await pool.connect();
  try {
    const query = `
      SELECT 
        id,
        username,
        email,
        role,
        created_at
      FROM users
      WHERE id = $1
    `;
    const values = [userId];
    console.log(" Running query:", query.trim(), "with values:", values);

    const result = await client.query(query, values);
    console.log(" Query result:", result.rows);

    return result.rows[0] || null;
  } catch (error: any) {
    console.error(" PostgreSQL Error in getLoggedInUserStatsService:", error.message);
    throw new Error(error.message); 
  } finally {
    client.release();
  }
};
