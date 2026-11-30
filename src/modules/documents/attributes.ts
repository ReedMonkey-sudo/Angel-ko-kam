import { integer, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";
import user from "@/modules/user/schema";

export const tableName = "student_documents";

export const documentAttributes = {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").references(() => user.id, { onDelete: "cascade" }),
  eventId: integer("event_id"),
  vendorId: integer("vendor_id"),
  uploadedBy: integer("uploaded_by").notNull(),
  title: varchar("title", { length: 150 }).notNull().default("Untitled document"),
  description: text("description"),
  fileName: varchar("file_name", { length: 255 }).notNull().default(""),
  fileUrl: text("file_url").notNull().default(""),
  mimeType: varchar("mime_type", { length: 100 })
    .notNull()
    .default("application/octet-stream"),
  resourceType: varchar("resource_type", { length: 20 }).notNull().default("image"),
  publicId: varchar("public_id", { length: 255 }).notNull(),
  mediaUrl: text("media_url").notNull().default(""),
  mediaType: varchar("media_type", { length: 20 }).notNull().default("image"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};
