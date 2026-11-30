import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import users from "./schema";
import Repository from "./repository";

class User {
  static async findAllAndCount(page: number, limit: number) {
    const offset = (page - 1) * limit;
    const [items, [{ count }]] = await Promise.all([
      db
        .select(Repository.selectQuery)
        .from(users)
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(users),
    ]);

    const totalItems = Number(count);
    return {
      items,
      page,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
    };
  }

  static async find(params: { id?: number; email?: string; phone?: string }) {
    const conditions = [];
    if (params.id !== undefined) conditions.push(eq(users.id, params.id));
    if (params.email !== undefined) conditions.push(eq(users.email, params.email));
    if (params.phone !== undefined) conditions.push(eq(users.phone, params.phone));
    if (conditions.length === 0) return null;

    const result = await db
      .select(Repository.selectQuery)
      .from(users)
      .where(and(...conditions))
      .limit(1);
    return result[0] ?? null;
  }

  static async create(params: typeof users.$inferInsert) {
    const [student] = await db
      .insert(users)
      .values(params)
      .returning(Repository.selectQuery);
    return student ?? null;
  }

  static async update(
    params: Partial<Omit<typeof users.$inferInsert, "id" | "password">>,
    id: number,
  ) {
    const [student] = await db
      .update(users)
      .set(params)
      .where(eq(users.id, id))
      .returning(Repository.selectQuery);
    return student ?? null;
  }

  static async destroy(id: number) {
    const [student] = await db
      .delete(users)
      .where(eq(users.id, id))
      .returning(Repository.selectQuery);
    return student ?? null;
  }
}

export default User;
