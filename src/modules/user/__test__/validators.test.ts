import { describe, expect, it } from "vitest";
import { createStudentValidationSchema } from "../validators";

const requiredStudentFields = {
  username: "Maya Rai",
  email: "maya@example.com",
  phone: "+9779812345678",
};

describe("createStudentValidationSchema", () => {
  it("accepts numeric values and numeric strings for numeric columns", () => {
    const result = createStudentValidationSchema.safeParse({
      ...requiredStudentFields,
      annualFamilyIncome: "12345.67",
      estimatedBudget: 25000,
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.annualFamilyIncome).toBe("12345.67");
      expect(result.data.estimatedBudget).toBe("25000");
    }
  });

  it("rejects placeholder text for numeric columns", () => {
    const result = createStudentValidationSchema.safeParse({
      ...requiredStudentFields,
      annualFamilyIncome: "string",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.path)).toContainEqual([
        "annualFamilyIncome",
      ]);
    }
  });
});
