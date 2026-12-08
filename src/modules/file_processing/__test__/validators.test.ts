import { describe, expect, it } from "vitest";
import { processFileValidationSchema } from "../validators";

describe("processFileValidationSchema", () => {
  it("accepts valid input", () => {
    const result = processFileValidationSchema.safeParse({
      file_id: 1,
      chunk_size: 5000,
      overlap: 200,
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing file_id", () => {
    const result = processFileValidationSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it("rejects non-positive file_id", () => {
    const result = processFileValidationSchema.safeParse({ file_id: 0 });
    expect(result.success).toBe(false);
  });

  it("uses defaults for optional fields", () => {
    const result = processFileValidationSchema.safeParse({ file_id: 1 });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.chunk_size).toBe(5000);
      expect(result.data.overlap).toBe(200);
    }
  });
});
