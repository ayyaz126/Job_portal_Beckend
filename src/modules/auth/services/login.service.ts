import bcrypt from "bcrypt";
import pool from "../../../adepters/postgres/postgres.adepters";
import { signAccessToken, signRefreshToken } from "../../../utils/jwt";

interface LoginInput {
  email: string;
  password: string;
}

export const loginUserService = async ({ email, password }: LoginInput) => {
  const client = await pool.connect();

  try {
  
    const result = await client.query(
      "SELECT id, username, email, password, role FROM users WHERE email = $1",
      [email]
    );

    const user = result.rows[0];

    if (!user) {
      const error: any = new Error("Invalid credentials");
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const error: any = new Error("Invalid credentials");
      error.statusCode = 401;
      throw error;
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role || "candidate", 
    };

    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  } finally {
    client.release();
  }
};
