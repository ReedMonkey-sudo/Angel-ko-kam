import z from "zod";

const optionalString = z.string().nullable().optional();
const optionalNumeric = z
  .union([
    z.string().trim().regex(
      /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/,
      "Must be a valid numeric value",
    ),
    z.number().finite(),
  ])
  .transform(String)
  .nullable()
  .optional();

const studentFields = {
  username: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  dateOfBirth: z.iso.date().nullable().optional(),
  gender: optionalString,
  nationality: optionalString,
  location: optionalString,
  country: optionalString,
  city: optionalString,
  address: optionalString,
  photo: optionalString,
  legalPhoto: optionalString,
  fatherName: optionalString,
  fatherOccupation: optionalString,
  fatherContact: optionalString,
  motherName: optionalString,
  motherOccupation: optionalString,
  motherContact: optionalString,
  guardianName: optionalString,
  guardianOccupation: optionalString,
  guardianContact: optionalString,
  maritalStatus: optionalString,
  annualFamilyIncome: optionalNumeric,
  incomeCurrency: optionalString,
  sponsorName: optionalString,
  sponsorRelationship: optionalString,
  sponsorOccupation: optionalString,
  sponsorAnnualIncome: optionalNumeric,
  highestEducation: optionalString,
  institutionName: optionalString,
  educationBoard: optionalString,
  graduationYear: z.number().int().nullable().optional(),
  academicPercentage: optionalNumeric,
  academicGpa: optionalNumeric,
  firstChoiceCountry: optionalString,
  secondChoiceCountry: optionalString,
  thirdChoiceCountry: optionalString,
  preferredCourse: optionalString,
  secondPreferredCourse: optionalString,
  preferredStudyLevel: optionalString,
  preferredIntake: optionalString,
  estimatedBudget: optionalNumeric,
  budgetCurrency: optionalString,
};

const createStudentValidationSchema = z.object(studentFields);
const updateStudentValidationSchema = z
  .object(studentFields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one student field is required",
  });
const paginationValidationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

export {
  createStudentValidationSchema,
  updateStudentValidationSchema,
  paginationValidationSchema,
};
