import { z } from "zod";

const createDocumentValidationSchema = z.object({
  title: z.string().trim().min(1).max(150).optional(),
  description: z.string().trim().max(2000).nullable().optional(),
});

const updateDocumentValidationSchema = z
  .object({
    title: z.string().trim().min(1).max(150).optional(),
    description: z.string().trim().max(2000).nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide a title or description to update",
  });

export {
  createDocumentValidationSchema,
  updateDocumentValidationSchema,
};
