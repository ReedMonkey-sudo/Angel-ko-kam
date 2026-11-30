import Controller from "./controller";

const routes = [
  {
    method: "post",
    controller: Controller.createFirstUser,
    path: "user",
  },
  {
    method: "post",
    controller: Controller.login,
    path: "user/login",
  },
  {
    method: "get",
    controller: Controller.list,
    path: "user",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.getById,
    path: "user/:id",
    authorization: true,
  },
  {
    method: "post",
    controller: Controller.create,
    path: "user",
    authorization: true,
  },
  {
    method: "patch",
    controller: Controller.update,
    path: "user/:id",
    authorization: true,
  },
  {
    method: "delete",
    controller: Controller.remove,
    path: "user/:id",
    authorization: true,
  },
];

export default routes;