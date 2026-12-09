import { describe, expect, it } from "vitest";
import {
  runStaticAnalysisValidationSchema,
  updateFindingStatusValidationSchema,
} from "../validators";

describe("runStaticAnalysisValidationSchema", () => {
  it("accepts valid input with file_id", () => {
    const result = runStaticAnalysisValidationSchema.safeParse({
      file_id: 1,
    });
    expect(result.success).toBe(true);
  });

  it("accepts optional scan_id and rules", () => {
    const result = runStaticAnalysisValidationSchema.safeParse({
      file_id: 1,
      scan_id: 5,
      rules: ["REGEX-001", "REGEX-007"],
    });
    expect(result.success).toBe(true);
  });

  it("accepts a null scan_id for uploaded files without a recon scan", () => {
    const result = runStaticAnalysisValidationSchema.safeParse({
      file_id: 1,
      scan_id: null,
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing file_id", () => {
    const result = runStaticAnalysisValidationSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it("rejects non-positive file_id", () => {
    const result = runStaticAnalysisValidationSchema.safeParse({
      file_id: 0,
    });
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

  it("rejects missing status", () => {
    const result = updateFindingStatusValidationSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});
