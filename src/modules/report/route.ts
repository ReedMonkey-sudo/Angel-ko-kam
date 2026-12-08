import Controller from "./controller";

export default [
  { method: "get", path: "reports/projects/:projectId/pdf", controller: Controller.project, authorization: true },
];
