import { describe, expect, it } from "vitest";
import {
  createUserValidationSchema,
  loginValidationSchema,
} from "../validators";

const requiredUserFields = {
  email: "admin@example.com",
  password: "change-this-password",
};

describe("createUserValidationSchema", () => {
  it("accepts a valid email and password", () => {
    const result = createUserValidationSchema.safeParse(requiredUserFields);
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = createUserValidationSchema.safeParse({
      ...requiredUserFields,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.path)).toContainEqual([
        "email",
      ]);
    }
  });

  it("rejects a password shorter than 8 characters", () => {
    const result = createUserValidationSchema.safeParse({
      ...requiredUserFields,
      password: "short",
    });
    expect(result.success).toBe(false);
  });
});

describe("loginValidationSchema", () => {
  it("accepts any non-empty password", () => {
    const result = loginValidationSchema.safeParse({
      email: "admin@example.com",
      password: "x",
    });
    expect(result.success).toBe(true);
  });
});