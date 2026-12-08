import { describe, expect, it } from "vitest";
import {
  createProjectValidationSchema,
  updateProjectValidationSchema,
} from "../validators";

const validProject = {
  name: "My Scan Project",
  description: "A test project",
  target_type: "url",
  target_url: "https://example.com",
};

describe("createProjectValidationSchema", () => {
  it("accepts a valid project", () => {
    const result = createProjectValidationSchema.safeParse(validProject);
    expect(result.success).toBe(true);
  });

  it("rejects empty name", () => {
    const result = createProjectValidationSchema.safeParse({
      ...validProject,
      name: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid target_type", () => {
    const result = createProjectValidationSchema.safeParse({
      ...validProject,
      target_type: "invalid",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid url", () => {
    const result = createProjectValidationSchema.safeParse({
      ...validProject,
      target_type: "url",
      target_url: "not-a-url",
    });
    expect(result.success).toBe(false);
  });
});

describe("updateProjectValidationSchema", () => {
  it("accepts partial update", () => {
    const result = updateProjectValidationSchema.safeParse({ name: "New" });
    expect(result.success).toBe(true);
  });

  it("rejects empty update", () => {
    const result = updateProjectValidationSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});
