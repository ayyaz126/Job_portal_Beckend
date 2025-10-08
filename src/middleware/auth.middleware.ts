import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt"; 
import { JwtPayload } from "jsonwebtoken";

interface RequestWithUser extends Request {
  user?: {
    id: number;
    role: string;
    email: string;
  };
}

export const protect = (
  req: RequestWithUser,
  res: Response,
  next: NextFunction
) => {
  try {

    let token = req.cookies.accessToken;   
    if (!token && req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }  
    if (!token) {
      return res.status(401).json({ message: "Access token not found" });
    }
    const decoded = verifyAccessToken(token) as JwtPayload;
    req.user = {
      id: decoded.id,
      role: decoded.role,
      email: decoded.email,
    };

    next(); 
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
