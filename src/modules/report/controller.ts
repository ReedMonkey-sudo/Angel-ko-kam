import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

export default {
  project: (req: IAuthRequest) => {
    const projectId = Number(req.params.projectId);
    if (!Number.isSafeInteger(projectId) || projectId < 1) throwErrorOnValidation("Invalid project id");
    return Service.generateProjectReport(projectId, req.user.id);
  },
};
