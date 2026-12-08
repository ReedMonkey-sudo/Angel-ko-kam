import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

const runDynamicAnalysis = async (req: IAuthRequest) => {
  const scanId = Number(req.body.scan_id);
  if (!Number.isSafeInteger(scanId) || scanId < 1) {
    throwErrorOnValidation("Valid scan_id is required");
  }
  const targetUrl = req.body.target_url;
  if (typeof targetUrl !== "string" || !targetUrl.trim()) {
    throwErrorOnValidation("target_url is required");
  }
  const timeout = Number(req.body.timeout) || 30000;
  return Service.runDynamicAnalysis(
    { scan_id: scanId, target_url: targetUrl, timeout },
    req.user.id,
  );
};

const getResultById = async (req: IAuthRequest) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    throwErrorOnValidation("Invalid result id");
  }
  return Service.getResultById(id, req.user.id);
};

const listResults = async (req: IAuthRequest) =>
  Service.listResults(
    req.query,
    req.user.id,
    req.query.project_id ? Number(req.query.project_id) : undefined,
  );

export default {
  runDynamicAnalysis,
  getResultById,
  listResults,
};
