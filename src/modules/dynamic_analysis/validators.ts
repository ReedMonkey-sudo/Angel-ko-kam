import z from "zod";

export const runDynamicAnalysisValidationSchema = z.object({
  scan_id: z.coerce.number().int().positive(),
  target_url: z.string().url("Invalid URL format"),
  timeout: z.coerce.number().int().positive().max(120000).default(30000),
});

export const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});
