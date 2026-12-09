import z from "zod";

export const runStaticAnalysisValidationSchema = z.object({
  file_id: z.coerce.number().int().positive(),
  scan_id: z.coerce.number().int().positive().nullable().optional(),
  rules: z.array(z.string()).optional(),
});

export const listFindingsValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  type: z
    .enum(["regex", "ast", "dynamic", "llm"])
    .optional(),
  severity: z
    .enum(["info", "low", "medium", "high", "critical"])
    .optional(),
  status: z
    .enum(["pending", "confirmed", "false_positive", "investigation"])
    .optional(),
});

export const updateFindingStatusValidationSchema = z.object({
  status: z.enum([
    "pending",
    "confirmed",
    "false_positive",
    "investigation",
  ]),
});
