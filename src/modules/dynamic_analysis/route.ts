import Controller from "./controller";

const routes = [
  {
    method: "post",
    controller: Controller.runDynamicAnalysis,
    path: "dynamic_analysis/run",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.getResultById,
    path: "dynamic_analysis/result/:id",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.listResults,
    path: "dynamic_analysis/results",
    authorization: true,
  },
];

export default routes;
