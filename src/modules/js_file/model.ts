import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import jsFiles from "./schema";
import Repository from "./repository";

class JsFile {
  static async count() {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(jsFiles);
    return Number(count);
  }

  static async findAllAndCount(page: number, limit: number, project_id?: number) {
    const offset = (page - 1) * limit;
    const conditions = [];
    if (project_id !== undefined) conditions.push(eq(jsFiles.project_id, project_id));

    const [items, [{ count }]] = await Promise.all([
      db
        .select(Repository.selectQuery)
        .from(jsFiles)
        .where(conditions.length ? and(...conditions) : undefined)
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(jsFiles),
    ]);

    const totalItems = Number(count);
    return {
      items,
      page,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
    };
  }

  static async find(params: { id?: number; project_id?: number }) {
    const conditions = [];
    if (params.id !== undefined) conditions.push(eq(jsFiles.id, params.id));
    if (params.project_id !== undefined)
      conditions.push(eq(jsFiles.project_id, params.project_id));
    if (conditions.length === 0) return null;

    const result = await db
      .select(Repository.selectQuery)
      .from(jsFiles)
      .where(and(...conditions))
      .limit(1);
    return result[0] ?? null;
  }

  static async create(params: typeof jsFiles.$inferInsert) {
    const [file] = await db
      .insert(jsFiles)
      .values(params)
      .returning(Repository.selectQuery);
    return file ?? null;
  }

  static async update(
    params: Partial<Omit<typeof jsFiles.$inferInsert, "id">>,
    id: number,
  ) {
    const [file] = await db
      .update(jsFiles)
      .set(params)
      .where(eq(jsFiles.id, id))
      .returning(Repository.selectQuery);
    return file ?? null;
  }

  static async destroy(id: number) {
    const [file] = await db
      .delete(jsFiles)
      .where(eq(jsFiles.id, id))
      .returning(Repository.selectQuery);
    return file ?? null;
  }
}

export default JsFile;
