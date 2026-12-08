import {
  serial,
  timestamp,
  text,
  integer,
  pgEnum,
} from "drizzle-orm/pg-core";

export const messageRoleEnum = pgEnum("message_role", ["user", "assistant"]);

const tableName = "ai_messages";

const attributes = {
  id: serial("id").primaryKey(),
  conversation_id: integer("conversation_id").notNull(),
  role: messageRoleEnum("role").notNull(),
  content: text("content").notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
};

export { tableName, attributes };
