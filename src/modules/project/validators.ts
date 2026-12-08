import z from "zod";

export const createProjectValidationSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().optional(),
  target_type: z.enum(["url", "file"]),
  target_url: z.string().url().optional(),
});

export const updateProjectValidationSchema = z
  .object({
    name: z.string().min(1).max(200).optional(),
    description: z.string().optional(),
    target_type: z.enum(["url", "file"]).optional(),
    target_url: z.string().url().optional(),
    status: z.enum(["active", "completed", "archived"]).optional(),
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

export const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});
