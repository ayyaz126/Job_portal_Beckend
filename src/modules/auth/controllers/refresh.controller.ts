import { Request, Response, NextFunction } from "express";
import {
  verifyRefreshToken,
  signAccessToken,
} from "../../../utils/jwt";
import { JwtPayload } from "jsonwebtoken";

export const handleRefreshToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const token = req.cookies.refreshToken;

    if (!token) {
      return res.status(401).json({ message: "No refresh token found" });
    }
    
    const decoded = verifyRefreshToken(token) as JwtPayload;

    if (!decoded || !decoded.id || !decoded.role) {
      return res.status(403).json({ message: "Invalid refresh token" });
    }

    const newAccessToken = signAccessToken({
      id: decoded.id,
      role: decoded.role,
      email: decoded.email,
    });

    return res.status(200).json({
      message: "Access token refreshed",
      accessToken: newAccessToken,
    });
  } catch (error) {
    console.error("Refresh token error:", error); 
    return res.status(403).json({ message: "Invalid or expired refresh token" });
  }
};
