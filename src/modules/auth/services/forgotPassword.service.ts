// src/modules/auth/services/forgotPassword.service.ts
import pool from "../../../adepters/postgres/postgres.adepters";
import { sendEmail } from "../../../utils/mailer.util";

export const forgotPasswordService = async (email: string) => {
  const client = await pool.connect();

  try {
    const userQuery = await client.query(
      "SELECT id, email FROM users WHERE email = $1",
      [email]
    );
    const user = userQuery.rows[0];

    if (!user) {
      throw new Error("User with this email not found");
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    const existing = await client.query(
      "SELECT id FROM password_resets WHERE user_id = $1",
      [user.id]
    );

    if (existing.rows.length > 0) {
      await client.query(
        `UPDATE password_resets 
         SET otp_code = $1, expires_at = $2 
         WHERE user_id = $3`,
        [otpCode, expiresAt, user.id]
      );
    } else {
      await client.query(
        `INSERT INTO password_resets (user_id, otp_code, expires_at)
         VALUES ($1, $2, $3)`,
        [user.id, otpCode, expiresAt]
      );
    }

    await sendEmail({
      to: user.email,
      subject: "Your OTP for Password Reset",
      html: `
        <h2>Password Reset OTP</h2>
        <p>Your OTP code is:</p>
        <h1>${otpCode}</h1>
        <p>This OTP will expire in 15 minutes.</p>
      `,
    });

    return { otp: otpCode }; 
  } catch (error) {
    throw error;
  } finally {
    client.release();
  }
};
