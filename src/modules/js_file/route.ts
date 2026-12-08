import Controller from "./controller";
import Service from "./service";

const routes = [
  {
    method: "post",
    controller: Controller.upload,
    path: "js_file/upload",
    authorization: true,
    validation: Service.uploadMiddleware,
  },
  {
    method: "get",
    controller: Controller.list,
    path: "js_file",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.getById,
    path: "js_file/:id",
    authorization: true,
  },
  {
    method: "delete",
    controller: Controller.remove,
    path: "js_file/:id",
    authorization: true,
  },
];

export default routes;
