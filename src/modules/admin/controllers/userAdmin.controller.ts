import { Request, Response, NextFunction } from "express";
import { getAllUsersService } from "../services/userAdmin.service";

export const getAllUsersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await getAllUsersService();

    return res.status(result.status || 500).json({
      message: result.message,
      users: result.users,
    });
  } catch (error) {
    next(error);
  }
};
