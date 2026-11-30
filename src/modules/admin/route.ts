import Controller from "./controller";

const routes = [
  {
    method: "get",
    controller: Controller.list,
    path: "admin",
    authorization: true,
    authCheckType: ["admin"],
  },
  {
    method: "post",
    controller: Controller.createFirstAdmin,
    path: "admin",
  },
  {
    method: "post",
    controller: Controller.login,
    path: "admin/login",
  },
];

export default routes;
