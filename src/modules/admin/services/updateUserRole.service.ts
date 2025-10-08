
import pool from "../../../adepters/postgres/postgres.adepters";

export const updateUserRoleService = async (userId: number, newRole: string) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `UPDATE users SET role = $1 WHERE id = $2 RETURNING id, email, role`,
      [newRole, userId]
    );

    if (result.rowCount === 0) {
      return { status: 404, message: "User not found" };
    }

    return {
      status: 200,
      message: "User role updated successfully",
      user: result.rows[0],
    };
  } catch (error) {
    console.error("Error updating user role:", error);
    return { status: 500, message: "Internal server error" };
  } finally {
    client.release();
  }
};
