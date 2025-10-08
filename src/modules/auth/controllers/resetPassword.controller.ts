// src/modules/auth/controllers/resetPassword.controller.ts
import { Request, Response } from "express";
import { resetPasswordService } from "../services/resetPassword.service";

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { otpCode, password } = req.body;

   
    if (!otpCode || !password) {
      return res
        .status(400)
        .json({ message: "OTP code and new password are required" });
    }

    await resetPasswordService(otpCode, password);

    return res.status(200).json({
      message: "Password has been reset successfully",
    });
  } catch (error: any) {
    console.error(" Error in resetPassword controller:", error.message);
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
