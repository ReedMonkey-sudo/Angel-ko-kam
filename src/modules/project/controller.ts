import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

const getId = (req: IAuthRequest) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    throwErrorOnValidation("Invalid project id");
  }
  return id;
};

const list = async (req: IAuthRequest) =>
  Service.list(req.query, req.user.id);
const getById = async (req: IAuthRequest) =>
  Service.getById(getId(req), req.user.id);
const create = async (req: IAuthRequest) =>
  Service.create(req.body, req.user.id);
const update = async (req: IAuthRequest) =>
  Service.update(getId(req), req.body, req.user.id);
const remove = async (req: IAuthRequest) =>
  Service.remove(getId(req), req.user.id);

export default {
  list,
  getById,
  create,
  update,
  remove,
};
