import pool from "../../../adepters/postgres/postgres.adepters";

export const getAllUsersService = async () => {
  const client = await pool.connect();

  try {
    const result = await client.query(`SELECT id, email, role FROM users ORDER BY id DESC`);
    
    return {
      status: 200,
      message: "Users fetched successfully",
      users: result.rows,
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    return { status: 500, message: "Internal server error" };
  } finally {
    client.release();
  }
};
