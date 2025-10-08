import { z } from "zod";

export const createJobSchema = z.object({
  title: z.string().min(3, { message: "Job title must be at least 3 characters" }),
  description: z.string().min(10, { message: "Job description must be at least 10 characters" }),
  company: z.string().min(2, { message: "Company name is required" }),
  location: z.string().min(2, { message: "Location is required" }),
});

export const updateJobSchema = z.object({
  title: z.string().min(3, { message: "Job title must be at least 3 characters" }).optional(),
  description: z.string().min(10, { message: "Job description must be at least 10 characters" }).optional(),
  company: z.string().min(2, { message: "Company name must be at least 2 characters" }).optional(),
  location: z.string().min(2, { message: "Location must be at least 2 characters" }).optional(),
});

export const getJobsQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  location: z.string().optional(),
  company: z.string().optional(),
  search: z.string().optional(), 
});

