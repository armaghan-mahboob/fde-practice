import { z } from "zod";

export const createProjectSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Too small: expected string to have >=3 characters")
      .max(100, "Too big: expected string to have <=100 characters"),
    description: z
      .string()
      .trim()
      .max(500, "Too big: expected string to have <=500 characters")
      .optional(),
    status: z.enum(["active", "archived"]).optional(),
  })
  .strict();

export const updateProjectSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Too small: expected string to have >=3 characters")
      .max(100, "Too big: expected string to have <=100 characters")
      .optional(),
    description: z
      .string()
      .trim()
      .max(500, "Too big: expected string to have <=500 characters")
      .optional(),
    status: z.enum(["active", "archived"]).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });
