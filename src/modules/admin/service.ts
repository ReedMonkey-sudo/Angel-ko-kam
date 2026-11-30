import { throwErrorOnValidation } from "@/utils/error";
import { comparePassword, hashPassword } from "@/utils/hashPassword";
import Token from "@/utils/token";
import Model from "./model";
import Resource from "./resource";
import {
  createAdminValidationSchema,
  loginValidationSchema,
  paginationValidationSchema,
} from "./validators";

const list = async (input: unknown) => {
  const parsed = paginationValidationSchema.safeParse(input ?? {});
  if (!parsed.success) return throwErrorOnValidation(parsed.error);
  const result = await Model.findAllAndCount(
    parsed.data.page,
    parsed.data.limit,
  );
  return { ...result, items: result.items.map(Resource.toJson) };
};

const parseAccount = (input: unknown) => {
  const parsed = createAdminValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);
  return parsed.data;
};

const createFirstAdmin = async (input: unknown) => {
  const account = parseAccount(input);
  if ((await Model.count()) !== 0) {
    throwErrorOnValidation("The initial admin account has already been created");
  }

  const admin = await Model.create({
    ...account,
    password: await hashPassword(account.password),
    info: { role: "admin" },
  });
  if (!admin) throw new Error("Failed to create admin account");
  return Resource.toJson(admin);
};

const login = async (input: unknown) => {
  const parsed = loginValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const admin = await Model.find({ email: parsed.data.email });
  if (!admin) return throwErrorOnValidation("Invalid credentials");
  if (!(await comparePassword(parsed.data.password, admin.password))) {
    throwErrorOnValidation("Invalid credentials");
  }

  const account = Resource.toJson(admin);
  const token = await Token.sign(
    { id: admin.id, email: admin.email, role: account.role },
    "7d",
  );
  return { token, user: account };
};

export default { list, createFirstAdmin, login };
