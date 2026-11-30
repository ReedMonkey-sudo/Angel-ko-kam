import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import { comparePassword, hashPassword } from "@/utils/hashPassword";
import Token from "@/utils/token";
import Model from "./model";
import Resource from "./resource";
import {
  createUserValidationSchema,
  loginValidationSchema,
  paginationValidationSchema,
  updateUserValidationSchema,
} from "./validators";

const list = async (params: unknown) => {
  const parsed = paginationValidationSchema.safeParse(params ?? {});
  if (!parsed.success) return throwErrorOnValidation(parsed.error);
  return Model.findAllAndCount(parsed.data.page, parsed.data.limit);
};

const find = async (params: { id?: number; email?: string }) => {
  const user = await Model.find(params);
  return user ? Resource.toJson(user) : null;
};

const getById = async (id: number) => {
  const user = await Model.find({ id });
  if (!user) throwNotFoundError("User");
  return Resource.toJson(user);
};

const createFirstUser = async (input: unknown) => {
  const parsed = createUserValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  if ((await Model.count()) !== 0) {
    throwErrorOnValidation("The initial user account has already been created");
  }

  const user = await Model.create({
    ...parsed.data,
    password: await hashPassword(parsed.data.password),
  });
  if (!user) throw new Error("Failed to create user account");
  return Resource.toJson(user);
};

const create = async (input: unknown) => {
  const parsed = createUserValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const duplicate = await Model.find({ email: parsed.data.email });
  if (duplicate) throwErrorOnValidation("A user with this email already exists");

  const user = await Model.create({
    ...parsed.data,
    password: await hashPassword(parsed.data.password),
  });
  if (!user) throw new Error("Failed to create user");
  return Resource.toJson(user);
};

const login = async (input: unknown) => {
  const parsed = loginValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const record = await Model.findForAuth(parsed.data.email);
  if (!record) return throwErrorOnValidation("Invalid credentials");
  if (!(await comparePassword(parsed.data.password, record.password))) {
    return throwErrorOnValidation("Invalid credentials");
  }

  const publicUser = Resource.toJson(record);
  const token = await Token.sign(
    { id: publicUser.id, email: publicUser.email },
    "7d",
  );
  return { token, user: publicUser };
};

const update = async (id: number, input: unknown) => {
  const parsed = updateUserValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const existing = await Model.find({ id });
  if (!existing) throwNotFoundError("User");

  const { email, password } = parsed.data;
  if (email) {
    const duplicate = await Model.find({ email });
    if (duplicate && duplicate.id !== id) {
      throwErrorOnValidation("A user with this email already exists");
    }
  }

  const user = await Model.update(
    {
      ...(email ? { email } : {}),
      ...(password ? { password: await hashPassword(password) } : {}),
    },
    id,
  );
  if (!user) throwNotFoundError("User");
  return Resource.toJson(user);
};

const remove = async (id: number) => {
  const user = await Model.destroy(id);
  if (!user) throwNotFoundError("User");
  return { message: "User deleted successfully" };
};

export default {
  list,
  find,
  getById,
  createFirstUser,
  create,
  login,
  update,
  remove,
};