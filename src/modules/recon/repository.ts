import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import { scan } from "@/config/db/schema";
import { jsFile } from "@/config/db/schema";

export const selectScanQuery = {
  id: scan.id,
  projectId: scan.project_id,
  type: scan.type,
  status: scan.status,
  startedAt: scan.started_at,
  completedAt: scan.completed_at,
  error: scan.error,
  createdAt: scan.created_at,
  updatedAt: scan.updated_at,
};

export const selectJsFileQuery = {
  id: jsFile.id,
  projectId: jsFile.project_id,
  scanId: jsFile.scan_id,
  filename: jsFile.filename,
  originalName: jsFile.original_name,
  storagePath: jsFile.storage_path,
  size: jsFile.size,
  mimeType: jsFile.mime_type,
  contentHash: jsFile.content_hash,
  isBeautified: jsFile.is_beautified,
  createdAt: jsFile.created_at,
  updatedAt: jsFile.updated_at,
};

export default {
  selectScanQuery,
  selectJsFileQuery,
};
