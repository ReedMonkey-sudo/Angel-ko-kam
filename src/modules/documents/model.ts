import { desc, eq } from "drizzle-orm";
import db from "@/config/db/index";
import documents from "./schema";

class DocumentModel {
  static async create(params: typeof documents.$inferInsert) {
    const [document] = await db
      .insert(documents)
      .values(params)
      .returning();
    return document ?? null;
  }

  static async findByStudent(studentId: number) {
    return db
      .select()
      .from(documents)
      .where(eq(documents.studentId, studentId))
      .orderBy(desc(documents.createdAt));
  }

  static async findById(id: number) {
    const [document] = await db
      .select()
      .from(documents)
      .where(eq(documents.id, id))
      .limit(1);
    return document ?? null;
  }

  static async update(
    id: number,
    params: Partial<Pick<typeof documents.$inferInsert, "title" | "description">>,
  ) {
    const [document] = await db
      .update(documents)
      .set(params)
      .where(eq(documents.id, id))
      .returning();
    return document ?? null;
  }

  static async destroy(id: number) {
    const [document] = await db
      .delete(documents)
      .where(eq(documents.id, id))
      .returning();
    return document ?? null;
  }
}

export default DocumentModel;
