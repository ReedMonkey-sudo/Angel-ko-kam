import FindingModel from "./model";
import ProjectModel from "@/modules/project/model";
import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import { findingListValidationSchema, updateFindingStatusValidationSchema } from "./validators";

const validateProjectOwnership = async (projectId: number, ownerId: number) => {
  const project = await ProjectModel.find({ id: projectId });
  if (!project) throwNotFoundError("Project");
  if ((project as any).ownerId !== ownerId) throwErrorOnValidation("Access denied");
};

const validateFindingOwnership = async (findingId: number, ownerId: number) => {
  const finding = await FindingModel.getById(findingId);
  if (!finding) throwNotFoundError("Finding");
  await validateProjectOwnership(finding.projectId, ownerId);
  return finding;
};

const classifyRisk = (severity: string) => {
  const scores: Record<string, number> = { info: 0, low: 25, medium: 50, high: 75, critical: 100 };
  const score = scores[severity] ?? 0;
  return { score, risk: score >= 75 ? "high" : score >= 50 ? "medium" : score > 0 ? "low" : "informational" };
};

const list = async (input: unknown, ownerId: number) => {
  const parsed = findingListValidationSchema.safeParse(input ?? {});
  if (!parsed.success) throwErrorOnValidation(parsed.error);
  if (parsed.data!.project_id) await validateProjectOwnership(parsed.data!.project_id, ownerId);
  const result = await FindingModel.list({
    projectId: parsed.data!.project_id,
    scanId: parsed.data!.scan_id,
    type: parsed.data!.type,
    severity: parsed.data!.severity,
    status: parsed.data!.status,
  }, parsed.data!.page, parsed.data!.limit);
  return {
    ...result,
    items: result.items.map((item: any) => ({ ...item, risk: classifyRisk(item.severity) })),
  };
};

const getById = async (findingId: number, ownerId: number) => {
  const finding = await validateFindingOwnership(findingId, ownerId);
  return { ...finding, risk: classifyRisk(finding.severity) };
};

const updateStatus = async (findingId: number, input: unknown, ownerId: number) => {
  const parsed = updateFindingStatusValidationSchema.safeParse(input);
  if (!parsed.success) throwErrorOnValidation(parsed.error);
  await validateFindingOwnership(findingId, ownerId);
  const finding = await FindingModel.updateStatus(findingId, parsed.data!.status, ownerId);
  if (!finding) throwNotFoundError("Finding");
  return { ...finding, risk: classifyRisk(finding.severity) };
};

const summary = async (projectId: number, ownerId: number) => {
  await validateProjectOwnership(projectId, ownerId);
  const result = await FindingModel.summary(projectId);
  const bySeverity = Object.fromEntries(result.severity.map((row) => [row.severity, Number(row.count)]));
  return { projectId, bySeverity, byStatus: Object.fromEntries(result.status.map((row) => [row.status, Number(row.count)])) };
};

export default { list, getById, updateStatus, summary, classifyRisk };
