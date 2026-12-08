import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import dynamicScanResults from "./schema";
import Repository from "./repository";

class DynamicScanModel {
  static async create(params: typeof dynamicScanResults.$inferInsert) {
    const [result] = await db
      .insert(dynamicScanResults)
      .values(params)
      .returning(Repository.selectQuery);
    return result ?? null;
  }

  static async getById(id: number) {
    const [result] = await db
      .select(Repository.selectQuery)
      .from(dynamicScanResults)
      .where(eq(dynamicScanResults.id, id))
      .limit(1);
    return result ?? null;
  }

  static async listForProject(
    projectId: number,
    page: number,
    limit: number,
  ) {
    const offset = (page - 1) * limit;
    const [items, [{ count }]] = await Promise.all([
      db
        .select(Repository.selectQuery)
        .from(dynamicScanResults)
        .where(eq(dynamicScanResults.project_id, projectId))
        .orderBy(dynamicScanResults.created_at)
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(dynamicScanResults),
    ]);

    return {
      items,
      page,
      totalItems: Number(count),
      totalPages: Math.ceil(Number(count) / limit),
    };
  }

  static async listForScan(scanId: number) {
    return await db
      .select(Repository.selectQuery)
      .from(dynamicScanResults)
      .where(eq(dynamicScanResults.scan_id, scanId))
      .orderBy(dynamicScanResults.created_at);
  }
}

export default DynamicScanModel;
