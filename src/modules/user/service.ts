import { randomBytes } from "crypto";
import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import { hashPassword } from "@/utils/hashPassword";
import Model from "./model";
import Resource from "./resource";
import {
  createStudentValidationSchema,
  paginationValidationSchema,
  updateStudentValidationSchema,
} from "./validators";

const list = async (params: unknown) => {
  const parsed = paginationValidationSchema.safeParse(params ?? {});
  if (!parsed.success) return throwErrorOnValidation(parsed.error);
  return Model.findAllAndCount(parsed.data.page, parsed.data.limit);
};

const find = async (params: { id?: number; email?: string; phone?: string }) => {
  const student = await Model.find(params);
  return student ? Resource.toJson(student) : null;
};

const getById = async (id: number) => {
  const student = await Model.find({ id });
  if (!student) throwNotFoundError("Student");
  return Resource.toJson(student);
};

const create = async (input: unknown) => {
  const parsed = createStudentValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const { email, phone } = parsed.data;
  const [duplicateEmail, duplicatePhone] = await Promise.all([
    Model.find({ email }),
    Model.find({ phone }),
  ]);
  if (duplicateEmail) throwErrorOnValidation("A student with this email already exists");
  if (duplicatePhone) throwErrorOnValidation("A student with this phone already exists");

  const student = await Model.create({
    ...parsed.data,
    password: await hashPassword(randomBytes(32).toString("hex")),
    accountStatus: true,
    isActivated: true,
  });
  if (!student) throw new Error("Failed to create student");
  return Resource.toJson(student);
};

const update = async (id: number, input: unknown) => {
  const parsed = updateStudentValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const existing = await Model.find({ id });
  if (!existing) throwNotFoundError("Student");

  const { email, phone } = parsed.data;
  const [duplicateEmail, duplicatePhone] = await Promise.all([
    email ? Model.find({ email }) : null,
    phone ? Model.find({ phone }) : null,
  ]);
  if (duplicateEmail && duplicateEmail.id !== id) {
    throwErrorOnValidation("A student with this email already exists");
  }
  if (duplicatePhone && duplicatePhone.id !== id) {
    throwErrorOnValidation("A student with this phone already exists");
  }

  const student = await Model.update(parsed.data, id);
  if (!student) throwNotFoundError("Student");
  return Resource.toJson(student);
};

const remove = async (id: number) => {
  const student = await Model.destroy(id);
  if (!student) throwNotFoundError("Student");
  return { message: "Student deleted successfully" };
};

export default { list, find, getById, create, update, remove };
