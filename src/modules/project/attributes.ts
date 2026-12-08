import {
  serial,
  timestamp,
  varchar,
  text,
  integer,
  boolean,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

export const projectTargetTypeEnum = pgEnum("project_target_type", [
  "url",
  "file",
]);

export const projectStatusEnum = pgEnum("project_status", [
  "active",
  "completed",
  "archived",
]);

const tableName = "projects";

const attributes = {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  description: text("description"),
  target_type: projectTargetTypeEnum("target_type").notNull(),
  target_url: varchar("target_url", { length: 1000 }),
  owner_id: integer("owner_id").notNull(),
  status: projectStatusEnum("status").default("active").notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export { tableName, attributes };
