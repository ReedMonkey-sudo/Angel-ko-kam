import Controller from "./controller";

export default [
  { method: "post", path: "jobs", controller: Controller.enqueue, authorization: true },
  { method: "get", path: "jobs/:id", controller: Controller.status, authorization: true },
];
