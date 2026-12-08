import {
  serial,
  timestamp,
  varchar,
  text,
  integer,
  jsonb,
  boolean,
} from "drizzle-orm/pg-core";

const tableName = "js_files";

const attributes = {
  id: serial("id").primaryKey(),
  project_id: integer("project_id").notNull(),
  scan_id: integer("scan_id"),
  filename: varchar("filename", { length: 255 }).notNull(),
  original_name: varchar("original_name", { length: 255 }).notNull(),
  storage_path: varchar("storage_path", { length: 500 }).notNull(),
  size: integer("size").notNull(),
  mime_type: varchar("mime_type", { length: 100 }),
  content_hash: varchar("content_hash", { length: 64 }),
  is_beautified: boolean("is_beautified").default(false).notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export { tableName, attributes };
