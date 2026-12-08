import z from "zod";

export const createJsFileValidationSchema = z.object({
  project_id: z.coerce.number().int().positive(),
});

export const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});
