import Controller from "./controller";

export default [
  { method: "get", path: "findings", controller: Controller.list, authorization: true },
  { method: "get", path: "findings/summary/:projectId", controller: Controller.summary, authorization: true },
  { method: "get", path: "findings/:id", controller: Controller.getById, authorization: true },
  { method: "patch", path: "findings/:id/status", controller: Controller.updateStatus, authorization: true },
];
