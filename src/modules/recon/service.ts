import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import {
  validateTargetUrl,
  isSameScope,
  extractScriptUrls,
  resolveUrl,
} from "@/config/security";
import { JS_FILES_DIR } from "@/config/multer";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import ReconModel from "./model";
import ProjectModel from "@/modules/project/model";
import {
  startReconValidationSchema,
  paginationValidationSchema,
} from "./validators";

const MAX_FETCH_TIMEOUT = 15000;
const MAX_FILES_PER_SCAN = 50;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

type ScanColumn = {
  id: number;
  projectId: number;
  type: string;
  status: string;
  startedAt: Date | null;
  completedAt: Date | null;
  error: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
};

type JsFileColumn = {
  id: number;
  projectId: number;
  scanId: number | null;
  filename: string;
  originalName: string;
  storagePath: string;
  size: number;
  mimeType: string | null;
  contentHash: string | null;
  isBeautified: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
};

const toScanJson = (scan: ScanColumn): ScanColumn => ({
  id: scan.id,
  projectId: scan.projectId,
  type: scan.type,
  status: scan.status,
  startedAt: scan.startedAt,
  completedAt: scan.completedAt,
  error: scan.error,
  createdAt: scan.createdAt,
  updatedAt: scan.updatedAt,
});

const toJsFileJson = (file: JsFileColumn): JsFileColumn => ({
  id: file.id,
  projectId: file.projectId,
  scanId: file.scanId,
  filename: file.filename,
  originalName: file.originalName,
  storagePath: file.storagePath,
  size: file.size,
  mimeType: file.mimeType,
  contentHash: file.contentHash,
  isBeautified: file.isBeautified,
  createdAt: file.createdAt,
  updatedAt: file.updatedAt,
});

async function fetchWithTimeout(
  url: string,
  timeoutMs: number = MAX_FETCH_TIMEOUT,
): Promise<Response> {
  let currentUrl = url;
  for (let redirectCount = 0; redirectCount <= 5; redirectCount++) {
    const validation = validateTargetUrl(currentUrl);
    if (!validation.valid) throw new Error(validation.error || "Invalid target URL");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(validation.url!.href, {
        signal: controller.signal,
        redirect: "manual",
      });
      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) return response;
        currentUrl = resolveUrl(currentUrl, location);
        continue;
      }
      return response;
    } finally {
      clearTimeout(timeout);
    }
  }
  throw new Error("Too many redirects");
}

function generateSafeFilename(originalName: string): string {
  const ext = path.extname(originalName).toLowerCase() || ".js";
  const base = path.basename(originalName, ext).replace(/[^a-zA-Z0-9_-]/g, "_") || "script";
  const random = crypto.randomBytes(6).toString("hex");
  return `${base}_${Date.now()}_${random}${ext}`;
}

async function saveJsFileToDisk(
  content: Buffer,
  originalName: string,
): Promise<{
  filename: string;
  storagePath: string;
  size: number;
  contentHash: string;
}> {
  const filename = generateSafeFilename(originalName);
  const storagePath = path.join(JS_FILES_DIR, filename);
  const contentHash = crypto.createHash("sha256").update(content).digest("hex");
  fs.writeFileSync(storagePath, content);
  return { filename, storagePath, size: content.length, contentHash };
}

const validateProjectOwnership = async (
  projectId: number,
  ownerId: number,
): Promise<void> => {
  const project = await ProjectModel.find({ id: projectId });
  if (!project) throwNotFoundError("Project");
  if ((project as any).ownerId !== ownerId) {
    throwErrorOnValidation("You do not own this project");
  }
};

const startRecon = async (
  input: unknown,
  ownerId: number,
): Promise<{ scan: ScanColumn; files: JsFileColumn[] }> => {
  const parsed = startReconValidationSchema.safeParse(input);
  if (!parsed.success) {
    throwErrorOnValidation(parsed.error);
  }

  const { project_id, target_url } = parsed.data!;

  await validateProjectOwnership(project_id, ownerId);

  const urlValidation = validateTargetUrl(target_url);
  if (!urlValidation.valid) {
    throwErrorOnValidation(urlValidation.error || "Invalid target URL");
  }

  const targetUrl = urlValidation.url!.href;

  const scan = await ReconModel.createScan(project_id);
  if (!scan) throw new Error("Failed to create scan record");

  await ReconModel.updateScan(scan.id, {
    status: "running",
    startedAt: new Date(),
  });

  let files: JsFileColumn[] = [];
  let error: string | null = null;

  try {
    const response = await fetchWithTimeout(targetUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch target: HTTP ${response.status}`);
    }

    const html = await response.text();
    const scriptUrls = extractScriptUrls(html);

    const collectedUrls: string[] = [];
    for (const src of scriptUrls) {
      if (collectedUrls.length >= MAX_FILES_PER_SCAN) break;

      const absoluteUrl = resolveUrl(target_url, src);
      if (!isSameScope(target_url, absoluteUrl)) continue;
      if (collectedUrls.includes(absoluteUrl)) continue;

      try {
        const jsResponse = await fetchWithTimeout(absoluteUrl);
        if (!jsResponse.ok) continue;

        const contentType = jsResponse.headers.get("content-type") || "";
        if (
          !contentType.includes("javascript") &&
          !contentType.includes("ecmascript")
        ) {
          continue;
        }

        const contentLength = jsResponse.headers.get("content-length");
        if (contentLength && Number(contentLength) > MAX_FILE_SIZE) continue;

        const arrayBuffer = await jsResponse.arrayBuffer();
        const content = Buffer.from(arrayBuffer);
        if (content.length > MAX_FILE_SIZE) continue;

        const originalName = path.basename(new URL(absoluteUrl).pathname) || "script.js";

        const saved = await saveJsFileToDisk(content, originalName);

        const created = await ReconModel.createJsFile({
          project_id,
          scan_id: scan.id,
          filename: saved.filename,
          original_name: originalName,
          storage_path: saved.storagePath,
          size: saved.size,
          mime_type: contentType,
          content_hash: saved.contentHash,
          is_beautified: false,
        });

        if (created) {
          files.push(toJsFileJson(created));
          collectedUrls.push(absoluteUrl);
        }
      } catch {
        continue;
      }
    }

    await ReconModel.updateScan(scan.id, {
      status: "completed",
      completedAt: new Date(),
    });
  } catch (err: any) {
    error = err.message || "Recon scan failed";
    await ReconModel.updateScan(scan.id, {
      status: "failed",
      completedAt: new Date(),
      error: error ?? undefined,
    });
    throw new Error(error ?? "Recon scan failed");
  }

  const finalScan = await ReconModel.getScanById(scan.id);
  if (!finalScan) throw new Error("Scan not found after completion");

  return {
    scan: toScanJson(finalScan),
    files,
  };
};

const getScanById = async (
  scanId: number,
  ownerId: number,
): Promise<{ scan: ScanColumn; files: JsFileColumn[] }> => {
  const scanRecord = await ReconModel.getScanById(scanId);
  if (!scanRecord) throwNotFoundError("Scan");
  if ((scanRecord as any).projectId) {
    const project = await ProjectModel.find({ id: (scanRecord as any).projectId });
    if (!project || (project as any).ownerId !== ownerId) {
      throwErrorOnValidation("Access denied");
    }
  }

  const files = await ReconModel.getJsFilesForScan(scanId);

  return {
    scan: toScanJson(scanRecord),
    files: files.map(toJsFileJson),
  };
};

const listScans = async (
  params: unknown,
  ownerId: number,
  project_id?: number | string,
): Promise<any> => {
  const parsed = paginationValidationSchema.safeParse(params ?? {});
  if (!parsed.success) throwErrorOnValidation(parsed.error);

  const targetProjectId =
    project_id !== undefined ? Number(project_id) : undefined;
  if (targetProjectId) {
    const project = await ProjectModel.find({ id: targetProjectId });
    if (!project || (project as any).ownerId !== ownerId) {
      throwErrorOnValidation("Access denied");
    }
  }

  return ReconModel.listScansForProject(
    targetProjectId || 0,
    parsed.data!.page,
    parsed.data!.limit,
  );
};

export default {
  startRecon,
  getScanById,
  listScans,
};
