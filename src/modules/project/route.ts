import Controller from "./controller";

const routes = [
  {
    method: "post",
    controller: Controller.create,
    path: "project",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.list,
    path: "project",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.getById,
    path: "project/:id",
    authorization: true,
  },
  {
    method: "patch",
    controller: Controller.update,
    path: "project/:id",
    authorization: true,
  },
  {
    method: "delete",
    controller: Controller.remove,
    path: "project/:id",
    authorization: true,
  },
];

export default routes;
