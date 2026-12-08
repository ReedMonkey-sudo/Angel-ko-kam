import { describe, expect, it } from "vitest";
import { createJsFileValidationSchema } from "../validators";

describe("createJsFileValidationSchema", () => {
  it("accepts a valid project_id", () => {
    const result = createJsFileValidationSchema.safeParse({ project_id: 1 });
    expect(result.success).toBe(true);
  });

  it("rejects missing project_id", () => {
    const result = createJsFileValidationSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it("rejects non-positive project_id", () => {
    const result = createJsFileValidationSchema.safeParse({ project_id: 0 });
    expect(result.success).toBe(false);
  });

  it("rejects non-integer project_id", () => {
    const result = createJsFileValidationSchema.safeParse({ project_id: "abc" });
    expect(result.success).toBe(false);
  });
});
