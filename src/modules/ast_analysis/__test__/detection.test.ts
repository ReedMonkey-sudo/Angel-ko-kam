import { describe, expect, it } from "vitest";
import {
  runAstDetection,
  getAstRules,
  getAstRuleById,
  AST_RULES,
  parseAstSafely,
} from "@/config/security/ast-rules";

describe("AST_RULES", () => {
  it("has rules defined", () => {
    expect(AST_RULES.length).toBeGreaterThan(0);
  });

  it("each rule has required fields", () => {
    for (const rule of AST_RULES) {
      expect(rule.id).toBeDefined();
      expect(rule.name).toBeDefined();
      expect(rule.description).toBeDefined();
      expect(rule.severity).toBeDefined();
      expect(rule.category).toBeDefined();
      expect(rule.confidence).toBeDefined();
    }
  });
});

describe("getAstRules", () => {
  it("returns all rules", () => {
    const rules = getAstRules();
    expect(rules.length).toBe(AST_RULES.length);
  });
});

describe("getAstRuleById", () => {
  it("returns rule by valid id", () => {
    const rule = getAstRuleById("AST-001");
    expect(rule).toBeDefined();
    expect(rule?.id).toBe("AST-001");
  });

  it("returns undefined for invalid id", () => {
    expect(getAstRuleById("INVALID")).toBeUndefined();
  });
});

describe("runAstDetection", () => {
  const code = `
    new Function("malicious code")();
    eval("bad code");
    setTimeout("string code", 1000);
    with (obj) { foo(); }
    document.write("<div>xss</div>");
    element.innerHTML = "<div>xss</div>";
    localStorage.setItem("key", "value");
    sessionStorage.setItem("key", "value");
    window.location = "http://evil.com";
    console.log("debug");
    import("dynamic-module");
  `;

  it("detects multiple findings", () => {
    const results = runAstDetection(code, 1, 1, "test.js");
    expect(results.length).toBeGreaterThan(0);
  });

  it("detects Function constructor", () => {
    const results = runAstDetection(code, 1, 1, "test.js");
    const f = results.filter((r) => r.ruleId === "AST-001");
    expect(f.length).toBeGreaterThan(0);
  });

  it("detects eval", () => {
    const results = runAstDetection(code, 1, 1, "test.js");
    const f = results.filter((r) => r.ruleId === "AST-004");
    expect(f.length).toBeGreaterThan(0);
  });

  it("returns correct source locations", () => {
    const results = runAstDetection(code, 1, 1, "test.js");
    for (const result of results) {
      expect(result.lineNumber).toBeGreaterThan(0);
      expect(result.columnNumber).toBeGreaterThanOrEqual(0);
    }
  });

  it("handles empty code", () => {
    const results = runAstDetection("", 1, 1, "test.js");
    expect(results.length).toBe(0);
  });

  it("respects custom rules filter", () => {
    const results = runAstDetection(code, 1, 1, "test.js", [
      getAstRuleById("AST-001")!,
    ]);
    for (const result of results) {
      expect(result.ruleId).toBe("AST-001");
    }
  });
});

describe("parseAstSafely", () => {
  it("parses valid code", () => {
    const result = parseAstSafely("const x = 1;");
    expect(result.error).toBeNull();
    expect(result.ast).toBeDefined();
  });

  it("returns error on invalid code", () => {
    const result = parseAstSafely("not valid js {{");
    expect(result.error).not.toBeNull();
    expect(result.ast).toBeNull();
  });
});
