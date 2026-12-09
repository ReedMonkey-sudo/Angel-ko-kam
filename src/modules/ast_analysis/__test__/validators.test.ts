import { describe, expect, it } from "vitest";
import {
  runAstAnalysisValidationSchema,
  updateFindingStatusValidationSchema,
} from "../validators";

describe("runAstAnalysisValidationSchema", () => {
  it("accepts valid input with file_id", () => {
    const result = runAstAnalysisValidationSchema.safeParse({
      file_id: 1,
    });
    expect(result.success).toBe(true);
  });

  it("accepts a null scan_id for uploaded files without a recon scan", () => {
    const result = runAstAnalysisValidationSchema.safeParse({
      file_id: 1,
      scan_id: null,
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing file_id", () => {
    const result = runAstAnalysisValidationSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it("rejects non-positive file_id", () => {
    const result = runAstAnalysisValidationSchema.safeParse({ file_id: 0 });
    expect(result.success).toBe(false);
  });
});

describe("updateFindingStatusValidationSchema", () => {
  it("accepts valid status values", () => {
    for (const status of [
      "pending",
      "confirmed",
      "false_positive",
      "investigation",
    ]) {
      const result = updateFindingStatusValidationSchema.safeParse({ status });
      expect(result.success).toBe(true);
    }
  });

  it("rejects invalid status", () => {
    const result = updateFindingStatusValidationSchema.safeParse({
      status: "invalid",
    });
    expect(result.success).toBe(false);
  });
});
