import z from "zod";

export const createConversationValidationSchema = z.object({
  project_id: z.coerce.number().int().positive(),
  finding_id: z.coerce.number().int().positive().optional(),
  title: z.string().trim().min(1).max(255).optional(),
});

export const addMessageValidationSchema = z.object({
  content: z.string().trim().min(1).max(20000),
  use_finding_context: z.boolean().optional().default(true),
});

export const interpretFindingValidationSchema = z.object({
  finding_id: z.coerce.number().int().positive(),
  conversation_id: z.coerce.number().int().positive().optional(),
  question: z.string().trim().max(5000).optional(),
});

export const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});
