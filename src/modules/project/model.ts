import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import projects from "./schema";
import Repository from "./repository";

class Project {
  static async count() {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(projects);
    return Number(count);
  }

  static async findAllAndCount(page: number, limit: number, ownerId: number) {
    const offset = (page - 1) * limit;
    const [items, [{ count }]] = await Promise.all([
      db
        .select(Repository.selectQuery)
        .from(projects)
        .where(eq(projects.owner_id, ownerId))
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(projects)
        .where(eq(projects.owner_id, ownerId)),
    ]);

    const totalItems = Number(count);
    return {
      items,
      page,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
    };
  }

  static async find(params: { id?: number; owner_id?: number }) {
    const conditions = [];
    if (params.id !== undefined) conditions.push(eq(projects.id, params.id));
    if (params.owner_id !== undefined)
      conditions.push(eq(projects.owner_id, params.owner_id));
    if (conditions.length === 0) return null;

    const result = await db
      .select(Repository.selectQuery)
      .from(projects)
      .where(and(...conditions))
      .limit(1);
    return result[0] ?? null;
  }

  static async create(params: typeof projects.$inferInsert) {
    const [project] = await db
      .insert(projects)
      .values(params)
      .returning(Repository.selectQuery);
    return project ?? null;
  }

  static async update(
    params: Partial<Omit<typeof projects.$inferInsert, "id">>,
    id: number,
  ) {
    const [project] = await db
      .update(projects)
      .set(params)
      .where(eq(projects.id, id))
      .returning(Repository.selectQuery);
    return project ?? null;
  }

  static async destroy(id: number) {
    const [project] = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning(Repository.selectQuery);
    return project ?? null;
  }
}

export default Project;
