import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import users from "./schema";
import Repository from "./repository";

class User {
  static async count() {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(users);
    return Number(count);
  }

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

  static async find(params: { id?: number; email?: string }) {
    const conditions = [];
    if (params.id !== undefined) conditions.push(eq(users.id, params.id));
    if (params.email !== undefined) conditions.push(eq(users.email, params.email));
    if (conditions.length === 0) return null;

    const result = await db
      .select(Repository.selectQuery)
      .from(users)
      .where(and(...conditions))
      .limit(1);
    return result[0] ?? null;
  }

  static async findForAuth(email: string) {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    return user ?? null;
  }

  static async create(params: typeof users.$inferInsert) {
    const [user] = await db
      .insert(users)
      .values(params)
      .returning(Repository.selectQuery);
    return user ?? null;
  }

  static async update(
    params: Partial<Omit<typeof users.$inferInsert, "id">>,
    id: number,
  ) {
    const [user] = await db
      .update(users)
      .set(params)
      .where(eq(users.id, id))
      .returning(Repository.selectQuery);
    return user ?? null;
  }

  static async destroy(id: number) {
    const [user] = await db
      .delete(users)
      .where(eq(users.id, id))
      .returning(Repository.selectQuery);
    return user ?? null;
  }
}

export default User;