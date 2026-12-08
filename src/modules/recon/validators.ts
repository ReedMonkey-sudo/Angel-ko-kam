import z from "zod";

export const startReconValidationSchema = z.object({
  project_id: z.coerce.number().int().positive(),
  target_url: z.string().url("Invalid URL format"),
});

export const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});
