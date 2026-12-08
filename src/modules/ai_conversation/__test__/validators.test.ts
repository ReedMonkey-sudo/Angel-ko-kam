import { describe, expect, it } from "vitest";
import {
  createConversationValidationSchema,
  addMessageValidationSchema,
  interpretFindingValidationSchema,
} from "../validators";

describe("AI conversation validators", () => {
  it("creates a conversation with a project", () => {
    expect(createConversationValidationSchema.safeParse({ project_id: "4", title: "Security review" }).success).toBe(true);
  });

  it("requires non-empty messages", () => {
    expect(addMessageValidationSchema.safeParse({ content: " " }).success).toBe(false);
  });

  it("requires a finding id for interpretation", () => {
    expect(interpretFindingValidationSchema.safeParse({ finding_id: "7" }).success).toBe(true);
  });
});
