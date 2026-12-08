import {
  serial,
  timestamp,
  varchar,
  text,
  integer,
  jsonb,
  boolean,
} from "drizzle-orm/pg-core";

const tableName = "dynamic_scan_results";

const attributes = {
  id: serial("id").primaryKey(),
  scan_id: integer("scan_id").notNull(),
  project_id: integer("project_id").notNull(),
  target_url: varchar("target_url", { length: 1000 }).notNull(),
  page_title: varchar("page_title", { length: 500 }),
  console_errors: jsonb("console_errors").default([]).notNull(),
  network_errors: jsonb("network_errors").default([]).notNull(),
  cookies: jsonb("cookies").default([]).notNull(),
  external_links: jsonb("external_links").default([]).notNull(),
  forms: jsonb("forms").default([]).notNull(),
  has_insecure_cookies: boolean("has_insecure_cookies").default(false).notNull(),
  has_mixed_content: boolean("has_mixed_content").default(false).notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export { tableName, attributes };
