import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

const getId = (req: IAuthRequest, name = "id") => {
  const id = Number(req.params[name]);
  if (!Number.isSafeInteger(id) || id < 1) throwErrorOnValidation(`Invalid ${name}`);
  return id;
};

export default {
  create: (req: IAuthRequest) => Service.create(req.body, req.user.id),
  list: (req: IAuthRequest) => {
    const projectId = Number(req.query.project_id);
    if (!Number.isSafeInteger(projectId) || projectId < 1) {
      throwErrorOnValidation("project_id is required");
    }
    return Service.list(projectId, req.query, req.user.id);
  },
  get: (req: IAuthRequest) => Service.get(getId(req), req.user.id),
  addMessage: (req: IAuthRequest) => Service.addMessage(getId(req), req.body, req.user.id),
  interpretFinding: (req: IAuthRequest) => Service.interpretFinding(req.body, req.user.id),
};
