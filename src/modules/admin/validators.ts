import z from "zod";

const createAdminValidationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const loginValidationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

export {
  createAdminValidationSchema,
  loginValidationSchema,
  paginationValidationSchema,
};
