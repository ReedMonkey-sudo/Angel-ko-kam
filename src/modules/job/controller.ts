import type { IAuthRequest } from "@/routes/index";
import Service from "./service";

export default {
  enqueue: (req: IAuthRequest) => Service.enqueue(req.body, req.user.id),
  status: (req: IAuthRequest) => Service.status(String(req.params.id), req.user.id),
};
