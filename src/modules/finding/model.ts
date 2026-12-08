import { and, eq, sql, type SQL } from "drizzle-orm";
import db from "@/config/db/index";
import { finding } from "@/config/db/schema";
import Repository from "./repository";

export type FindingFilters = {
  projectId?: number;
  scanId?: number;
  type?: "regex" | "ast" | "dynamic" | "llm";
  severity?: "info" | "low" | "medium" | "high" | "critical";
  status?: "pending" | "confirmed" | "false_positive" | "investigation";
};

class FindingModel {
  static async getById(id: number) {
    const [result] = await db
      .select(Repository.selectQuery)
      .from(finding)
      .where(eq(finding.id, id))
      .limit(1);
    return result ?? null;
  }

  static async list(filters: FindingFilters, page: number, limit: number) {
    const conditions: SQL[] = [];
    if (filters.projectId) conditions.push(eq(finding.project_id, filters.projectId));
    if (filters.scanId) conditions.push(eq(finding.scan_id, filters.scanId));
    if (filters.type) conditions.push(eq(finding.type, filters.type));
    if (filters.severity) conditions.push(eq(finding.severity, filters.severity));
    if (filters.status) conditions.push(eq(finding.status, filters.status));
    const where = conditions.length ? and(...conditions) : undefined;
    const offset = (page - 1) * limit;

    const [items, countRows] = await Promise.all([
      db
        .select(Repository.selectQuery)
        .from(finding)
        .where(where)
        .orderBy(finding.created_at)
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(finding).where(where),
    ]);

    const totalItems = Number(countRows[0]?.count ?? 0);
    return { items, page, totalItems, totalPages: Math.ceil(totalItems / limit) };
  }

  static async updateStatus(id: number, status: FindingFilters["status"], reviewerId: number) {
    if (!status) return null;
    const [result] = await db
      .update(finding)
      .set({ status, reviewed_by: reviewerId, reviewed_at: new Date() })
      .where(eq(finding.id, id))
      .returning(Repository.selectQuery);
    return result ?? null;
  }

  static async summary(projectId: number) {
    const severityRows = await db
      .select({ severity: finding.severity, count: sql<number>`count(*)` })
      .from(finding)
      .where(eq(finding.project_id, projectId))
      .groupBy(finding.severity);
    const statusRows = await db
      .select({ status: finding.status, count: sql<number>`count(*)` })
      .from(finding)
      .where(eq(finding.project_id, projectId))
      .groupBy(finding.status);
    return { severity: severityRows, status: statusRows };
  }
}

export default FindingModel;
