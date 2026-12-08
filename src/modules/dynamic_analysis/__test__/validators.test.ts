import { describe, expect, it } from "vitest";
import { runDynamicAnalysisValidationSchema } from "../validators";

describe("runDynamicAnalysisValidationSchema", () => {
  it("accepts valid input", () => {
    const result = runDynamicAnalysisValidationSchema.safeParse({
      scan_id: 1,
      target_url: "https://example.com",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing scan_id", () => {
    const result = runDynamicAnalysisValidationSchema.safeParse({
      target_url: "https://example.com",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing target_url", () => {
    const result = runDynamicAnalysisValidationSchema.safeParse({
      scan_id: 1,
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid URL format", () => {
    const result = runDynamicAnalysisValidationSchema.safeParse({
      scan_id: 1,
      target_url: "not-a-url",
    });
    expect(result.success).toBe(false);
  });

  it("uses default timeout", () => {
    const result = runDynamicAnalysisValidationSchema.safeParse({
      scan_id: 1,
      target_url: "https://example.com",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.timeout).toBe(30000);
    }
  });
});
