import {
  serial,
  timestamp,
  varchar,
  text,
  integer,
  jsonb,
} from "drizzle-orm/pg-core";

const tableName = "js_chunks";

const attributes = {
  id: serial("id").primaryKey(),
  file_id: integer("file_id").notNull(),
  project_id: integer("project_id").notNull(),
  chunk_index: integer("chunk_index").notNull(),
  content: text("content").notNull(),
  start_line: integer("start_line"),
  end_line: integer("end_line"),
  start_column: integer("start_column"),
  end_column: integer("end_column"),
  chunk_type: varchar("chunk_type", { length: 50 }).default("code").notNull(),
  source_file: varchar("source_file", { length: 255 }).notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export { tableName, attributes };
