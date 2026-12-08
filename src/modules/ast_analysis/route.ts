import type { IAuthRequest } from "@/routes/index";
import Controller from "./controller";
import Service from "./service";

const routes = [
  {
    method: "post",
    controller: Controller.runAstAnalysis,
    path: "ast_analysis/run",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.listFindings,
    path: "ast_analysis/findings",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.getFindingById,
    path: "ast_analysis/findings/:id",
    authorization: true,
  },
  {
    method: "patch",
    controller: Controller.updateFindingStatus,
    path: "ast_analysis/findings/:id/status",
    authorization: true,
  },
  {
    method: "get",
    controller: Service.getRules,
    path: "ast_analysis/rules",
    authorization: true,
  },
];

export default routes;
