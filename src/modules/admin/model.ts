import { eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import admins from "./schema";
import Repository from "./repository";

class Admin {
  static async count() {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(admins);
    return Number(count);
  }

  static async findAllAndCount(page: number, limit: number) {
    const offset = (page - 1) * limit;
    const [items, [{ count }]] = await Promise.all([
      db
        .select(Repository.selectQuery)
        .from(admins)
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(admins),
    ]);

    const totalItems = Number(count);
    return {
      items,
      page,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
    };
  }

  static async create(params: typeof admins.$inferInsert) {
    const [admin] = await db.insert(admins).values(params).returning();
    return admin ?? null;
  }

  static async find(params: { id?: number; email?: string }) {
    if (params.id === undefined && params.email === undefined) return null;
    const result = params.id !== undefined
      ? await db.select().from(admins).where(eq(admins.id, params.id)).limit(1)
      : params.email !== undefined
        ? await db.select().from(admins).where(eq(admins.email, params.email)).limit(1)
        : [];
    return result[0] ?? null;
  }

  static async destroy(id: number) {
    return db.delete(admins).where(eq(admins.id, id)).returning();
  }
}

export default Admin;
