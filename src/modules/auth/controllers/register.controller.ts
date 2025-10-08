import { Request, Response, NextFunction } from "express";
import { registerSchema } from "../dto/auth.zod";
import { registerUserService } from "../services/register.service";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
  
    const data = registerSchema.parse(req.body);

    const { user, accessToken, refreshToken } = await registerUserService(data);   

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    return res.status(201).json({
      message: "User registered successfully",
      accessToken,
      user,
    });
  } catch (error: any) {
    
    if (error.name === "ZodError") {
      return res.status(400).json({
        message: "Validation failed",
        errors: error.errors, 
      });
    }

    if (error.status) {
      return res.status(error.status).json({
        message: error.message || "Something went wrong",
      });
    }      
    next(error);
  }
};
