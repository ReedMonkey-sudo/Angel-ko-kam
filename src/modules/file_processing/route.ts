import Controller from "./controller";

const routes = [
  {
    method: "post",
    controller: Controller.process,
    path: "file_processing/process",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.getChunks,
    path: "file_processing/chunks/:file_id",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.listChunks,
    path: "file_processing/chunks",
    authorization: true,
  },
  {
    method: "post",
    controller: Controller.beautify,
    path: "file_processing/beautify",
    authorization: true,
  },
  {
    method: "post",
    controller: Controller.parse,
    path: "file_processing/parse",
    authorization: true,
  },
];

export default routes;
