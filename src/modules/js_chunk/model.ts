import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import jsChunks from "./schema";
import Repository from "./repository";

class JsChunk {
  static async create(params: typeof jsChunks.$inferInsert) {
    const [chunk] = await db
      .insert(jsChunks)
      .values(params)
      .returning(Repository.selectQuery);
    return chunk ?? null;
  }

  static async createMany(params: typeof jsChunks.$inferInsert[]) {
    return await db
      .insert(jsChunks)
      .values(params)
      .returning(Repository.selectQuery);
  }

  static async getByFileId(fileId: number) {
    return await db
      .select(Repository.selectQuery)
      .from(jsChunks)
      .where(eq(jsChunks.file_id, fileId))
      .orderBy(jsChunks.chunk_index);
  }

  static async count() {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(jsChunks);
    return Number(count);
  }

  static async findAllAndCount(page: number, limit: number, file_id?: number) {
    const offset = (page - 1) * limit;
    const conditions = [];
    if (file_id !== undefined) conditions.push(eq(jsChunks.file_id, file_id));

    const [items, [{ count }]] = await Promise.all([
      db
        .select(Repository.selectQuery)
        .from(jsChunks)
        .where(conditions.length ? and(...conditions) : undefined)
        .orderBy(jsChunks.chunk_index)
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(jsChunks),
    ]);

    const totalItems = Number(count);
    return {
      items,
      page,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
    };
  }

  static async destroyByFileId(fileId: number) {
    return await db.delete(jsChunks).where(eq(jsChunks.file_id, fileId));
  }
}

export default JsChunk;
