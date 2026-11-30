import z from "zod";

const nullableString = (maxLength = Number.MAX_SAFE_INTEGER) =>
  z.string().max(maxLength).nullable().optional();
const nullableDate = z
  .union([z.date(), z.string().datetime(), z.string().date()])
  .transform((value) =>
    value instanceof Date ? value.toISOString().slice(0, 10) : value.slice(0, 10),
  )
  .nullable()
  .optional();

const staffFields = {
  staffCode: z.string().min(1).max(30).optional(),
  firstName: z.string().min(1).max(100).optional(),
  lastName: z.string().min(1).max(100).optional(),
  email: z.string().email().max(150).optional(),
  phone: z.string().min(1).max(20).optional(),
  alternativePhone: nullableString(20),
  gender: nullableString(20),
  dateOfBirth: nullableDate,
  address: nullableString(255),
  city: nullableString(100),
  country: nullableString(100),
  profilePhoto: nullableString(),
  password: z.string().min(8).max(255).optional(),
  role: z.string().min(1).max(50).optional(),
  accountStatus: z.boolean().optional(),
  isEmailVerified: z.boolean().optional(),
  designation: nullableString(100),
  department: nullableString(100),
  employmentStatus: z.string().min(1).max(30).optional(),
  employmentType: nullableString(50),
  joiningDate: nullableDate,
  leavingDate: nullableDate,
  managerId: z.number().int().positive().nullable().optional(),
  specialization: nullableString(255),
  assignedCountries: nullableString(),
  languages: nullableString(),
  experienceYears: z.number().int().nonnegative().nullable().optional(),
  emergencyContactName: nullableString(100),
  emergencyContactPhone: nullableString(20),
  notes: nullableString(),
};

const createStaffSchema = z.object({
  ...staffFields,
  staffCode: z.string().min(1).max(30),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email().max(150),
  phone: z.string().min(1).max(20),
  password: z.string().min(8).max(255),
});

const updateStaffSchema = z
  .object(staffFields)
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for staff update",
  });

const updateOwnProfileSchema = z
  .object({
    firstName: z.string().min(1).max(100).optional(),
    lastName: z.string().min(1).max(100).optional(),
    phone: z.string().min(1).max(20).optional(),
    alternativePhone: nullableString(20),
    gender: nullableString(20),
    dateOfBirth: nullableDate,
    address: nullableString(255),
    city: nullableString(100),
    country: nullableString(100),
    profilePhoto: nullableString(),
    emergencyContactName: nullableString(100),
    emergencyContactPhone: nullableString(20),
    notes: nullableString(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one profile field is required",
  });

const loginStaffSchema = z.object({
  email: z.string().email().max(150),
  password: z.string().min(1),
});

type CreateStaffInput = z.infer<typeof createStaffSchema>;
type UpdateStaffInput = z.infer<typeof updateStaffSchema>;
type UpdateOwnProfileInput = z.infer<typeof updateOwnProfileSchema>;
type LoginStaffInput = z.infer<typeof loginStaffSchema>;

export {
  createStaffSchema,
  loginStaffSchema,
  updateStaffSchema,
  updateOwnProfileSchema,
  type CreateStaffInput,
  type LoginStaffInput,
  type UpdateOwnProfileInput,
  type UpdateStaffInput,
};
