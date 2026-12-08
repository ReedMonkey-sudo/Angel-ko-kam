import { describe, expect, it } from "vitest";
import {
  runRegexDetection,
  getAllRules,
  getRuleById,
  REGEX_RULES,
} from "@/config/security/rules";

describe("REGEX_RULES", () => {
  it("has rules defined", () => {
    expect(REGEX_RULES.length).toBeGreaterThan(0);
  });

  it("each rule has required fields", () => {
    for (const rule of REGEX_RULES) {
      expect(rule.id).toBeDefined();
      expect(rule.name).toBeDefined();
      expect(rule.description).toBeDefined();
      expect(rule.type).toBe("regex");
      expect(rule.severity).toBeDefined();
      expect(rule.pattern).toBeDefined();
      expect(rule.category).toBeDefined();
      expect(rule.confidence).toBeDefined();
    }
  });
});

describe("getAllRules", () => {
  it("returns all rules", () => {
    const rules = getAllRules();
    expect(rules.length).toBe(REGEX_RULES.length);
  });
});

describe("getRuleById", () => {
  it("returns rule by valid id", () => {
    const rule = getRuleById("REGEX-001");
    expect(rule).toBeDefined();
    expect(rule?.id).toBe("REGEX-001");
  });

  it("returns undefined for invalid id", () => {
    expect(getRuleById("INVALID")).toBeUndefined();
  });
});

describe("runRegexDetection", () => {
  const code = `
    const apiKey = "AKIAIOSFODNN7EXAMPLE";
    const password = "my-secret-password-12345";
    eval("malicious code");
    document.write("<div>hello</div>");
    console.log("debug info");
    const url = "https://localhost:3000/internal";
  `;

  it("detects multiple findings", () => {
    const results = runRegexDetection(code, 1, 1, "test.js");
    expect(results.length).toBeGreaterThan(0);
  });

  it("detects hardcoded API key", () => {
    const results = runRegexDetection(code, 1, 1, "test.js");
    const apiKeyFindings = results.filter((r) => r.ruleId === "REGEX-004");
    expect(apiKeyFindings.length).toBeGreaterThan(0);
  });

  it("detects eval usage", () => {
    const results = runRegexDetection(code, 1, 1, "test.js");
    const evalFindings = results.filter((r) => r.ruleId === "REGEX-007");
    expect(evalFindings.length).toBeGreaterThan(0);
  });

  it("returns correct source locations", () => {
    const results = runRegexDetection(code, 1, 1, "test.js");
    for (const result of results) {
      expect(result.lineNumber).toBeGreaterThan(0);
      expect(result.columnNumber).toBeGreaterThan(0);
      expect(result.sourceLocation.start).toBeGreaterThanOrEqual(0);
      expect(result.sourceLocation.end).toBeGreaterThan(
        result.sourceLocation.start,
      );
    }
  });

  it("handles empty code", () => {
    const results = runRegexDetection("", 1, 1, "test.js");
    expect(results.length).toBe(0);
  });

  it("respects custom rules filter", () => {
    const results = runRegexDetection(code, 1, 1, "test.js", [
      getRuleById("REGEX-001")!,
    ]);
    expect(results.length).toBeGreaterThan(0);
    for (const result of results) {
      expect(result.ruleId).toBe("REGEX-001");
    }
  });
});
