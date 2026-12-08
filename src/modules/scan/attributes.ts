import {
  serial,
  timestamp,
  varchar,
  text,
  integer,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

export const scanTypeEnum = pgEnum("scan_type", [
  "recon",
  "static",
  "dynamic",
  "llm",
  "pdf",
]);

export const scanStatusEnum = pgEnum("scan_status", [
  "pending",
  "running",
  "completed",
  "failed",
]);

const tableName = "scans";

const attributes = {
  id: serial("id").primaryKey(),
  project_id: integer("project_id").notNull(),
  type: scanTypeEnum("type").notNull(),
  status: scanStatusEnum("status").default("pending").notNull(),
  started_at: timestamp("started_at", { withTimezone: true }),
  completed_at: timestamp("completed_at", { withTimezone: true }),
  error: text("error"),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export { tableName, attributes };
