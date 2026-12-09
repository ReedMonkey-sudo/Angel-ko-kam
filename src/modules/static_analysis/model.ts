import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import { finding } from "@/config/db/schema";
import Repository from "./repository";

class StaticAnalysisModel {
  static async createFinding(params: typeof finding.$inferInsert) {
    const [result] = await db
      .insert(finding)
      .values(params)
      .returning(Repository.selectQuery);
    return result ?? null;
  }

  static async createManyFindings(params: typeof finding.$inferInsert[]) {
    return await db
      .insert(finding)
      .values(params)
      .returning(Repository.selectQuery);
  }

  static async getById(id: number) {
    const [result] = await db
      .select(Repository.selectQuery)
      .from(finding)
      .where(eq(finding.id, id))
      .limit(1);
    return result ?? null;
  }

  static async listForProject(
    projectId: number,
    page: number,
    limit: number,
    filters?: {
      type?: string;
      severity?: string;
      status?: string;
    },
  ) {
    const offset = (page - 1) * limit;
    const conditions = [eq(finding.project_id, projectId)];

    if (filters?.type) conditions.push(eq(finding.type, filters.type as any));
    if (filters?.severity) conditions.push(eq(finding.severity, filters.severity as any));
    if (filters?.status) conditions.push(eq(finding.status, filters.status as any));

    const [items, [{ count }]] = await Promise.all([
      db
        .select(Repository.selectQuery)
        .from(finding)
        .where(and(...conditions))
        .orderBy(finding.created_at)
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(finding).where(and(...conditions)),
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
      .from(finding)
      .where(eq(finding.scan_id, scanId))
      .orderBy(finding.severity);
  }

  static async updateStatus(
    id: number,
    status: string,
    reviewedBy: number | null,
  ) {
    const [result] = await db
      .update(finding)
      .set({
        status: status as any,
        reviewed_by: reviewedBy,
        reviewed_at: new Date(),
      })
      .where(eq(finding.id, id))
      .returning(Repository.selectQuery);
    return result ?? null;
  }

  static async deleteForScan(scanId: number, fileId: number) {
    return await db.delete(finding).where(and(
      eq(finding.scan_id, scanId),
      eq(finding.file_id, fileId),
      eq(finding.type, "regex"),
    ));
  }
}

export default StaticAnalysisModel;
