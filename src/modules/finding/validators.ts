import z from "zod";

export const findingListValidationSchema = z.object({
  project_id: z.coerce.number().int().positive().optional(),
  scan_id: z.coerce.number().int().positive().optional(),
  type: z.enum(["regex", "ast", "dynamic", "llm"]).optional(),
  severity: z.enum(["info", "low", "medium", "high", "critical"]).optional(),
  status: z.enum(["pending", "confirmed", "false_positive", "investigation"]).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

export const updateFindingStatusValidationSchema = z.object({
  status: z.enum(["pending", "confirmed", "false_positive", "investigation"]),
});
