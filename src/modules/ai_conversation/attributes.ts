import {
  serial,
  timestamp,
  varchar,
  text,
  integer,
} from "drizzle-orm/pg-core";

const tableName = "ai_conversations";

const attributes = {
  id: serial("id").primaryKey(),
  project_id: integer("project_id").notNull(),
  finding_id: integer("finding_id"),
  title: varchar("title", { length: 255 }).notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export { tableName, attributes };
