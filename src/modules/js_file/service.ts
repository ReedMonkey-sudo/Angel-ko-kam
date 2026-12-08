import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import { upload } from "@/config/multer";
import { JS_FILES_DIR } from "@/config/multer";
import type { MulterFile } from "@/config/multer";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import Model from "./model";
import ProjectModel from "@/modules/project/model";
import {
  paginationValidationSchema,
} from "./validators";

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

const toJson = (file: JsFileColumn): JsFileColumn => ({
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

const computeHash = (buffer: Buffer): string => {
  return crypto.createHash("sha256").update(buffer).digest("hex");
};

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

const uploadFiles = async (
  files: MulterFile[],
  projectId: number,
  ownerId: number,
) => {
  await validateProjectOwnership(projectId, ownerId);

  const results = [];
  for (const file of files) {
    const buffer = fs.readFileSync(file.path);
    const contentHash = computeHash(buffer);

    const created = await Model.create({
      project_id: projectId,
      filename: file.filename,
      original_name: file.originalname,
      storage_path: file.path,
      size: file.size,
      mime_type: file.mimetype,
      content_hash: contentHash,
      is_beautified: false,
    });
    if (!created) throw new Error("Failed to save file metadata");
    results.push(toJson(created));
  }
  return results;
};

const list = async (params: unknown, ownerId: number, project_id?: number) => {
  const parsed = paginationValidationSchema.safeParse(params ?? {});
  if (!parsed.success) return throwErrorOnValidation(parsed.error);
  return Model.findAllAndCount(parsed.data.page, parsed.data.limit, project_id);
};

const getById = async (id: number, ownerId: number) => {
  const file = await Model.find({ id });
  if (!file) throwNotFoundError("JsFile");
  if ((file as any).projectId) {
    const project = await ProjectModel.find({ id: (file as any).projectId });
    if (!project || (project as any).ownerId !== ownerId) {
      throwErrorOnValidation("Access denied");
    }
  }
  return toJson(file);
};

const remove = async (id: number, ownerId: number) => {
  const file = await Model.find({ id });
  if (!file) throwNotFoundError("JsFile");
  if ((file as any).projectId) {
    const project = await ProjectModel.find({ id: (file as any).projectId });
    if (!project || (project as any).ownerId !== ownerId) {
      throwErrorOnValidation("Access denied");
    }
  }

  try {
    fs.unlinkSync((file as any).storagePath);
  } catch {
    // file may already be deleted
  }

  const deleted = await Model.destroy(id);
  if (!deleted) throwNotFoundError("JsFile");
  return { message: "File deleted successfully" };
};

export default {
  upload: uploadFiles,
  list,
  getById,
  remove,
  uploadMiddleware: upload.array("files", 10),
};
