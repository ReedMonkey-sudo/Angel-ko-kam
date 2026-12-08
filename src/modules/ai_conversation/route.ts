import Controller from "./controller";

export default [
  { method: "post", path: "ai/conversations", controller: Controller.create, authorization: true },
  { method: "get", path: "ai/conversations", controller: Controller.list, authorization: true },
  { method: "get", path: "ai/conversations/:id", controller: Controller.get, authorization: true },
  { method: "post", path: "ai/conversations/:id/messages", controller: Controller.addMessage, authorization: true },
  { method: "post", path: "ai/findings/interpret", controller: Controller.interpretFinding, authorization: true },
];
