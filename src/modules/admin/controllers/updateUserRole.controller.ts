import { Request, Response, NextFunction } from "express";
import { updateUserRoleService } from "../services/updateUserRole.service";
import { updateUserRoleSchema, idParamSchema } from "../dto/admin.zod";
import { ZodError } from "zod";

export const updateUserRoleController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
  
    const parsedParams = idParamSchema.parse({ params: req.params });
    const parsedBody = updateUserRoleSchema.parse({ body: req.body });

    const userId = parseInt(parsedParams.params.id);
    const { role } = parsedBody.body;

    const result = await updateUserRoleService(userId, role);

    return res.status(result.status || 500).json({
      message: result.message,
      user: result.user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        message: "Validation error",
        errors: (error as ZodError).issues, 
      });
    }

    next(error);
  }
};
