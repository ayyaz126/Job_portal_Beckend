// src/modules/auth/services/resetPassword.service.ts
import pool from "../../../adepters/postgres/postgres.adepters";
import bcrypt from "bcrypt";

export const resetPasswordService = async (
  otpCode: string,
  newPassword: string
) => {
  const client = await pool.connect();

  try {
    const otpQuery = await client.query(
      `SELECT user_id, expires_at 
       FROM password_resets 
       WHERE otp_code = $1`,
      [otpCode]
    );

    const resetRecord = otpQuery.rows[0];
    if (!resetRecord) {
      throw new Error("Invalid or expired OTP code");
    }

    if (new Date(resetRecord.expires_at) < new Date()) {
      throw new Error("OTP code has expired");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await client.query(`UPDATE users SET password = $1 WHERE id = $2`, [
      hashedPassword,
      resetRecord.user_id,
    ]);

    await client.query(`DELETE FROM password_resets WHERE otp_code = $1`, [
      otpCode,
    ]);
  } catch (error) {
    throw error;
  } finally {
    client.release();
  }
};
