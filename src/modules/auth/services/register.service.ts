import bcrypt from "bcrypt";
import pool from "../../../adepters/postgres/postgres.adepters";
import { signAccessToken, signRefreshToken } from "../../../utils/jwt";

interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

export const registerUserService = async ({
  username,
  email,
  password,
}: RegisterInput) => {
  const client = await pool.connect();

  try {
    const existingUser = await client.query(
      "SELECT 1 FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      const error: any = new Error("User already exists");
      error.status = 409;
      throw error;
    }

    const saltRounds = Number(process.env.BCRYPT_SALT) || 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const userRole = "user";

    const newUser = await client.query(
      `INSERT INTO users (username, email, password, role) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, username, email, role`,
      [username, email, hashedPassword, userRole]
    );

    const user = newUser.rows[0];

    const accessToken = signAccessToken({
      id: user.id,
      role: user.role,
      email: user.email,
    });

    const refreshToken = signRefreshToken({
      id: user.id,
      role: user.role,
      email: user.email,
    });

    return { user, accessToken, refreshToken };
  } catch (error) {
    console.error("Register Service Error:", error);
    throw error;
  } finally {
    client.release();
  }
};
