import { describe, expect, it } from "vitest";
import { startReconValidationSchema } from "../validators";

describe("startReconValidationSchema", () => {
  it("accepts a valid recon request", () => {
    const result = startReconValidationSchema.safeParse({
      project_id: 1,
      target_url: "https://example.com",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing project_id", () => {
    const result = startReconValidationSchema.safeParse({
      target_url: "https://example.com",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing target_url", () => {
    const result = startReconValidationSchema.safeParse({
      project_id: 1,
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid URL format", () => {
    const result = startReconValidationSchema.safeParse({
      project_id: 1,
      target_url: "not-a-url",
    });
    expect(result.success).toBe(false);
  });

  it("rejects non-positive project_id", () => {
    const result = startReconValidationSchema.safeParse({
      project_id: 0,
      target_url: "https://example.com",
    });
    expect(result.success).toBe(false);
  });
});
