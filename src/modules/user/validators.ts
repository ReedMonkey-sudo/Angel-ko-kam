import z from "zod";

const createUserValidationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const loginValidationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const updateUserValidationSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(8),
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

export {
  createUserValidationSchema,
  loginValidationSchema,
  updateUserValidationSchema,
  paginationValidationSchema,
};