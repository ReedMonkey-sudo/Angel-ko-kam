import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

const getId = (req: IAuthRequest) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) throwErrorOnValidation("Invalid finding id");
  return id;
};

export default {
  list: (req: IAuthRequest) => Service.list(req.query, req.user.id),
  getById: (req: IAuthRequest) => Service.getById(getId(req), req.user.id),
  updateStatus: (req: IAuthRequest) => Service.updateStatus(getId(req), req.body, req.user.id),
  summary: (req: IAuthRequest) => {
    const projectId = Number(req.params.projectId);
    if (!Number.isSafeInteger(projectId) || projectId < 1) throwErrorOnValidation("Invalid project id");
    return Service.summary(projectId, req.user.id);
  },
};
