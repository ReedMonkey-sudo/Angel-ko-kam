import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import type { MulterFile } from "@/config/multer";
import Service from "./service";

const getId = (req: IAuthRequest) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    throwErrorOnValidation("Invalid file id");
  }
  return id;
};

const upload = async (req: IAuthRequest) => {
  const projectId = Number(req.body.project_id);
  if (!Number.isSafeInteger(projectId) || projectId < 1) {
    throwErrorOnValidation("Valid project_id is required");
  }
  const files = (req as any).files as MulterFile[] | undefined;
  if (!files || files.length === 0) {
    throwErrorOnValidation("No files uploaded");
  }
  return Service.upload(files!, projectId, req.user.id);
};

const list = async (req: IAuthRequest) =>
  Service.list(req.query, req.user.id, req.query.project_id
    ? Number(req.query.project_id)
    : undefined);

const getById = async (req: IAuthRequest) =>
  Service.getById(getId(req), req.user.id);

const remove = async (req: IAuthRequest) =>
  Service.remove(getId(req), req.user.id);

export default {
  upload,
  list,
  getById,
  remove,
};
