import type { IAuthRequest } from "@/routes/index";
import Service from "./service";

const list = async (req: IAuthRequest) => Service.list(req.query);
const createFirstAdmin = async (req: IAuthRequest) =>
  Service.createFirstAdmin(req.body);
const login = async (req: IAuthRequest) => Service.login(req.body);

export default { list, createFirstAdmin, login };
