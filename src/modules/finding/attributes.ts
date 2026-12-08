import {
  serial,
  timestamp,
  varchar,
  text,
  integer,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

export const findingTypeEnum = pgEnum("finding_type", [
  "regex",
  "ast",
  "dynamic",
  "llm",
]);

export const findingSeverityEnum = pgEnum("finding_severity", [
  "info",
  "low",
  "medium",
  "high",
  "critical",
]);

export const findingStatusEnum = pgEnum("finding_status", [
  "pending",
  "confirmed",
  "false_positive",
  "investigation",
]);

const tableName = "findings";

const attributes = {
  id: serial("id").primaryKey(),
  project_id: integer("project_id").notNull(),
  scan_id: integer("scan_id"),
  file_id: integer("file_id"),
  rule_id: varchar("rule_id", { length: 100 }),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  type: findingTypeEnum("type").notNull(),
  severity: findingSeverityEnum("severity").notNull(),
  status: findingStatusEnum("status").default("pending").notNull(),
  evidence: text("evidence"),
  source_location: jsonb("source_location"),
  line_number: integer("line_number"),
  column_number: integer("column_number"),
  reviewed_by: integer("reviewed_by"),
  reviewed_at: timestamp("reviewed_at", { withTimezone: true }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export { tableName, attributes };
