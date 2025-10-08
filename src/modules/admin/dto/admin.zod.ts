import { z } from "zod";

export const updateUserRoleSchema = z.object({
  body: z.object({
    role: z.enum(["admin", "candidate", "employer"])
      .refine((val) => !!val, {
        message: "Role is required and must be valid (admin, candidate, employer)",
      }),
  }),
});

export const idParamSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, "ID must be a valid number"),
  }),
});

