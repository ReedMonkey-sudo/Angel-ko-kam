import Controller from "./controller";

const routes = [
  {
    method: "post",
    controller: Controller.startRecon,
    path: "recon/scan",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.getScanById,
    path: "recon/scan/:id",
    authorization: true,
  },
  {
    method: "get",
    controller: Controller.listScans,
    path: "recon/scan",
    authorization: true,
  },
];

export default routes;
