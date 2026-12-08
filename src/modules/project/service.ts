import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import Model from "./model";
import Repository from "./repository";
import {
  createProjectValidationSchema,
  updateProjectValidationSchema,
  paginationValidationSchema,
} from "./validators";

type ProjectColumn = {
  id: number;
  name: string;
  description: string | null;
  targetType: string | null;
  targetUrl: string | null;
  ownerId: number;
  status: string;
  createdAt: Date | null;
  updatedAt: Date | null;
};

const toJson = (project: ProjectColumn): ProjectColumn => ({
  id: project.id,
  name: project.name,
  description: project.description,
  targetType: project.targetType,
  targetUrl: project.targetUrl,
  ownerId: project.ownerId,
  status: project.status,
  createdAt: project.createdAt,
  updatedAt: project.updatedAt,
});

const list = async (params: unknown, ownerId: number) => {
  const parsed = paginationValidationSchema.safeParse(params ?? {});
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const all = await Model.findAllAndCount(parsed.data.page, parsed.data.limit);
  return {
    ...all,
    items: all.items.filter((item) => item.ownerId === ownerId),
  };
};

const getById = async (id: number, ownerId: number) => {
  const project = await Model.find({ id });
  if (!project) throwNotFoundError("Project");
  if (project.ownerId !== ownerId) {
    throwErrorOnValidation("You do not own this project");
  }
  return toJson(project);
};

const create = async (input: unknown, ownerId: number) => {
  const parsed = createProjectValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const project = await Model.create({
    ...parsed.data,
    owner_id: ownerId,
  });
  if (!project) throw new Error("Failed to create project");
  return toJson(project);
};

const update = async (id: number, input: unknown, ownerId: number) => {
  const parsed = updateProjectValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const existing = await Model.find({ id });
  if (!existing) throwNotFoundError("Project");
  if (existing.ownerId !== ownerId) {
    throwErrorOnValidation("You do not own this project");
  }

  const project = await Model.update(
    {
      ...(parsed.data.name !== undefined ? { name: parsed.data.name } : {}),
      ...(parsed.data.description !== undefined
        ? { description: parsed.data.description }
        : {}),
      ...(parsed.data.target_type !== undefined
        ? { target_type: parsed.data.target_type }
        : {}),
      ...(parsed.data.target_url !== undefined
        ? { target_url: parsed.data.target_url }
        : {}),
      ...(parsed.data.status !== undefined ? { status: parsed.data.status } : {}),
    },
    id,
  );
  if (!project) throwNotFoundError("Project");
  return toJson(project);
};

const remove = async (id: number, ownerId: number) => {
  const project = await Model.find({ id });
  if (!project) throwNotFoundError("Project");
  if (project.ownerId !== ownerId) {
    throwErrorOnValidation("You do not own this project");
  }

  const deleted = await Model.destroy(id);
  if (!deleted) throwNotFoundError("Project");
  return { message: "Project deleted successfully" };
};

export default {
  list,
  getById,
  create,
  update,
  remove,
};
