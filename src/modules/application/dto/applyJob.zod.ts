import { z } from "zod";

export const applyJobSchema = z.object({
  coverLetter: z
    .string()
    .min(10, { message: "Cover letter must be at least 10 characters" }),
});
