import { Request, Response } from "express";
import { forgotPasswordService } from "../services/forgotPassword.service";

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const result = await forgotPasswordService(email);

    return res.status(200).json({
      message: "OTP sent to your email for password reset",
      otp: process.env.NODE_ENV === "development" ? result.otp : undefined, 
    });
  } catch (error: any) {
    console.error(" Error in forgotPassword controller:", error.message);
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
