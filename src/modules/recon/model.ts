import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import { scan } from "@/config/db/schema";
import { jsFile } from "@/config/db/schema";
import Repository from "./repository";

class ReconModel {
  static async createScan(projectId: number) {
    const [result] = await db
      .insert(scan)
      .values({
        project_id: projectId,
        type: "recon",
        status: "pending",
      })
      .returning(Repository.selectScanQuery);
    return result ?? null;
  }

  static async updateScan(
    id: number,
    params: {
      status?: string;
      startedAt?: Date;
      completedAt?: Date;
      error?: string | null;
    },
  ) {
    const setParams: Partial<typeof scan.$inferInsert> = {
      ...(params.status ? { status: params.status as any } : {}),
      ...(params.startedAt ? { started_at: params.startedAt } : {}),
      ...(params.completedAt ? { completed_at: params.completedAt } : {}),
      ...(params.error !== undefined ? { error: params.error } : {}),
    };
    const [result] = await db
      .update(scan)
      .set(setParams)
      .where(eq(scan.id, id))
      .returning(Repository.selectScanQuery);
    return result ?? null;
  }

  static async getScanById(id: number) {
    const [result] = await db
      .select(Repository.selectScanQuery)
      .from(scan)
      .where(eq(scan.id, id))
      .limit(1);
    return result ?? null;
  }

  static async listScansForProject(
    projectId: number,
    page: number,
    limit: number,
  ) {
    const offset = (page - 1) * limit;
    const [items, [{ count }]] = await Promise.all([
      db
        .select(Repository.selectScanQuery)
        .from(scan)
        .where(eq(scan.project_id, projectId))
        .limit(limit)
        .offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(scan).where(eq(scan.project_id, projectId)),
    ]);
    return {
      items,
      page,
      totalItems: Number(count),
      totalPages: Math.ceil(Number(count) / limit),
    };
  }

  static async createJsFile(params: typeof jsFile.$inferInsert) {
    const [result] = await db
      .insert(jsFile)
      .values(params)
      .returning(Repository.selectJsFileQuery);
    return result ?? null;
  }

  static async getJsFilesForScan(scanId: number) {
    return await db
      .select(Repository.selectJsFileQuery)
      .from(jsFile)
      .where(eq(jsFile.scan_id, scanId));
  }
}

export default ReconModel;
