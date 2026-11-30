import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

const getId = (req: IAuthRequest) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    throwErrorOnValidation("Invalid user id");
  }
  return id;
};

const list = async (req: IAuthRequest) => Service.list(req.query);
const getById = async (req: IAuthRequest) => Service.getById(getId(req));
const createFirstUser = async (req: IAuthRequest) =>
  Service.createFirstUser(req.body);
const create = async (req: IAuthRequest) => Service.create(req.body);
const login = async (req: IAuthRequest) => Service.login(req.body);
const update = async (req: IAuthRequest) =>
  Service.update(getId(req), req.body);
const remove = async (req: IAuthRequest) => Service.remove(getId(req));

export default {
  list,
  getById,
  createFirstUser,
  create,
  login,
  update,
  remove,
};