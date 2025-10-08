import { Request, Response, NextFunction } from "express";
import { deleteUserByIdService } from "../services/deleteUserAdmin.service";
import { idParamSchema } from "../dto/admin.zod";
import { ZodError } from "zod";

export const deleteUserByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validatedParams = idParamSchema.parse({ params: req.params });
    const userId = parseInt(validatedParams.params.id);    
    const result = await deleteUserByIdService(userId);
    return res.status(result.status).json({
      message: result.message,
      user: result.user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        message: "Validation Error",
        errors: (error as ZodError).issues,
      });
    }
    next(error);
  }
};
