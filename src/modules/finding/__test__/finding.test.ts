import { describe, expect, it } from "vitest";
import { findingListValidationSchema, updateFindingStatusValidationSchema } from "../validators";
import FindingService from "../service";

describe("finding management", () => {
  it("validates finding list filters", () => {
    const result = findingListValidationSchema.safeParse({
      project_id: "12",
      severity: "high",
      status: "confirmed",
      page: "2",
      limit: "50",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid finding status", () => {
    expect(updateFindingStatusValidationSchema.safeParse({ status: "open" }).success).toBe(false);
  });

  it("classifies severity into risk scores", () => {
    expect(FindingService.classifyRisk("critical")).toEqual({ score: 100, risk: "high" });
    expect(FindingService.classifyRisk("medium")).toEqual({ score: 50, risk: "medium" });
    expect(FindingService.classifyRisk("info")).toEqual({ score: 0, risk: "informational" });
  });
});
