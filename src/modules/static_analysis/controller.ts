import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

const getId = (req: IAuthRequest) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    throwErrorOnValidation("Invalid finding id");
  }
  return id;
};

const runStaticAnalysis = async (req: IAuthRequest) => {
  const fileId = Number(req.body.file_id);
  if (!Number.isSafeInteger(fileId) || fileId < 1) {
    throwErrorOnValidation("Valid file_id is required");
  }
  const scanId = req.body.scan_id
    ? Number(req.body.scan_id)
    : null;
  const rules = Array.isArray(req.body.rules) ? req.body.rules : undefined;
  return Service.runStaticAnalysis(
    { file_id: fileId, scan_id: scanId, rules },
    req.user.id,
  );
};

const listFindings = async (req: IAuthRequest) =>
  Service.listFindings(
    req.query,
    req.user.id,
    req.query.project_id ? Number(req.query.project_id) : undefined,
  );

const getFindingById = async (req: IAuthRequest) =>
  Service.getFindingById(getId(req), req.user.id);

const updateFindingStatus = async (req: IAuthRequest) =>
  Service.updateFindingStatus(getId(req), req.user.id, req.body);

export default {
  runStaticAnalysis,
  listFindings,
  getFindingById,
  updateFindingStatus,
};
