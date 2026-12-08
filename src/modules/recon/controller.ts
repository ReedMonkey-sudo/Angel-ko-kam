import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

const getId = (req: IAuthRequest) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    throwErrorOnValidation("Invalid scan id");
  }
  return id;
};

const startRecon = async (req: IAuthRequest) => {
  const projectId = Number(req.body.project_id);
  if (!Number.isSafeInteger(projectId) || projectId < 1) {
    throwErrorOnValidation("Valid project_id is required");
  }
  const targetUrl = req.body.target_url;
  if (typeof targetUrl !== "string" || !targetUrl.trim()) {
    throwErrorOnValidation("target_url is required");
  }
  return Service.startRecon(
    { project_id: projectId, target_url: targetUrl },
    req.user.id,
  );
};

const getScanById = async (req: IAuthRequest) =>
  Service.getScanById(getId(req), req.user.id);

const listScans = async (req: IAuthRequest) =>
  Service.listScans(req.query, req.user.id, req.query.project_id
    ? Number(req.query.project_id)
    : undefined);

export default {
  startRecon,
  getScanById,
  listScans,
};
