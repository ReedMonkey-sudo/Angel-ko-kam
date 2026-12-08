import type { IAuthRequest } from "@/routes/index";
import Controller from "./controller";
import Service from "./service";

const routes = [
  {
    method: "post",
    controller: Controller.runStaticAnalysis,
    path: "static_analysis/run",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.listFindings,
    path: "static_analysis/findings",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.getFindingById,
    path: "static_analysis/findings/:id",
    authorization: true,
  },
  {
    method: "patch",
    controller: Controller.updateFindingStatus,
    path: "static_analysis/findings/:id/status",
    authorization: true,
  },
  {
    method: "get",
    controller: Service.getRules,
    path: "static_analysis/rules",
    authorization: true,
  },
];

export default routes;
