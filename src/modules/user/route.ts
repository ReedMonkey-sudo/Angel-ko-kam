import Controller from "./controller";

const staffAccess = {
  authorization: true,
  authCheckType: ["staff"],
};

const routes = [
  {
    method: "get",
    controller: Controller.list,
    path: "user",
    ...staffAccess,
  },
  {
    method: "get",
    controller: Controller.getById,
    path: "user/:id",
    ...staffAccess,
  },
  {
    method: "post",
    controller: Controller.create,
    path: "user",
    ...staffAccess,
  },
  {
    method: "patch",
    controller: Controller.update,
    path: "user/:id",
    ...staffAccess,
  },
  {
    method: "delete",
    controller: Controller.remove,
    path: "user/:id",
    ...staffAccess,
  },
];

export default routes;
