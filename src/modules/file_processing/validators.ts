import z from "zod";

export const processFileValidationSchema = z.object({
  file_id: z.coerce.number().int().positive(),
  chunk_size: z.coerce.number().int().positive().max(100000).default(5000),
  overlap: z.coerce.number().int().nonnegative().max(1000).default(200),
});

export const beautifyValidationSchema = z.object({
  code: z.string().min(1),
});

export const parseValidationSchema = z.object({
  code: z.string().min(1),
});

export const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});
