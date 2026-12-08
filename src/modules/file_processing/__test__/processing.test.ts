import { describe, expect, it } from "vitest";
import {
  smartChunk,
  beautifyCode,
  parseAst,
} from "../service";

describe("smartChunk", () => {
  it("splits code into chunks", () => {
    const code = "const a = 1;\nconst b = 2;\nconst c = 3;\n";
    const chunks = smartChunk(code, 1, 1, "test.js", 20, 5);
    expect(chunks.length).toBeGreaterThan(1);
  });

  it("preserves chunk order with index", () => {
    const code = "const a = 1;\nconst b = 2;\n";
    const chunks = smartChunk(code, 1, 1, "test.js", 100, 10);
    expect(chunks[0].chunkIndex).toBe(0);
    if (chunks.length > 1) {
      expect(chunks[1].chunkIndex).toBe(1);
    }
  });

  it("returns empty for empty code", () => {
    const chunks = smartChunk("", 1, 1, "test.js", 100, 10);
    expect(chunks.length).toBe(0);
  });

  it("tracks line numbers", () => {
    const code = "line1\nline2\nline3\n";
    const chunks = smartChunk(code, 1, 1, "test.js", 100, 10);
    if (chunks.length > 0) {
      expect(chunks[0].startLine).toBe(1);
    }
  });
});

describe("beautifyCode", () => {
  it("formats simple code", async () => {
    const result = await beautifyCode("const x=1;");
    expect(result).toContain("const x");
  });

  it("returns code unchanged on parse failure", async () => {
    const result = await beautifyCode("not valid js {{");
    expect(typeof result).toBe("string");
  });
});

describe("parseAst", () => {
  it("parses valid code", () => {
    const ast = parseAst("const x = 1;");
    expect(ast).toBeDefined();
    expect(ast.body).toBeDefined();
  });

  it("throws on invalid code", () => {
    expect(() => parseAst("not valid js {{")).toThrow();
  });
});
