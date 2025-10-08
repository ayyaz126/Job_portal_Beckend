import pool from "../../../adepters/postgres/postgres.adepters";

export const deleteUserByIdService = async (userId: number) => {
  const client = await pool.connect();

  try {
    const result = await client.query(`DELETE FROM users WHERE id = $1 RETURNING id, email, role`, [userId]);

    if (result.rowCount === 0) {
      return { status: 404, message: "User not found" };
    }

    return {
      status: 200,
      message: "User deleted successfully",
      user: result.rows[0],
    };
  } catch (error) {
    console.error("Error deleting user:", error);
    return { status: 500, message: "Internal server error" };
  } finally {
    client.release();
  }
};
