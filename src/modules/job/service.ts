import z from "zod";
import queue from "@/config/queue";
import FindingModel from "@/modules/finding/model";
import ProjectModel from "@/modules/project/model";
import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";

const enqueueSchema = z.object({
  type: z.enum(["finding-summary"]),
  project_id: z.coerce.number().int().positive(),
});

const validateOwnership = async (projectId: number, ownerId: number) => {
  const project = await ProjectModel.find({ id: projectId });
  if (!project) throwNotFoundError("Project");
  if ((project as any).ownerId !== ownerId) throwErrorOnValidation("Access denied");
};

queue.process("finding-summary", async (job) => {
  const { projectId } = job.data as { projectId: number };
  return FindingModel.summary(projectId);
});

const enqueue = async (input: unknown, ownerId: number) => {
  const parsed = enqueueSchema.safeParse(input);
  if (!parsed.success) throwErrorOnValidation(parsed.error);
  await validateOwnership(parsed.data!.project_id, ownerId);
  const job = await queue.add("finding-summary", { projectId: parsed.data!.project_id }, {
    removeOnComplete: 100,
    removeOnFail: 100,
    attempts: 3,
    backoff: { type: "exponential", delay: 1000 },
  });
  return { jobId: job.id, state: await job.getState() };
};

const status = async (jobId: string, ownerId: number) => {
  const job = await queue.getJob(jobId);
  if (!job) throwNotFoundError("Job");
  const projectId = (job.data as any)?.projectId;
  if (!Number.isSafeInteger(projectId)) throwErrorOnValidation("Invalid job payload");
  await validateOwnership(projectId, ownerId);
  return {
    id: job.id,
    name: job.name,
    state: await job.getState(),
    result: job.returnvalue ?? null,
    failedReason: job.failedReason ?? null,
  };
};

export default { enqueue, status };
