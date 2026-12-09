import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import { runRegexDetection, getAllRules } from "@/config/security/rules";
import StaticAnalysisModel from "./model";
import JsFileModel from "@/modules/js_file/model";
import ProjectModel from "@/modules/project/model";
import {
  runStaticAnalysisValidationSchema,
  listFindingsValidationSchema,
  updateFindingStatusValidationSchema,
} from "./validators";

type FindingColumn = {
  id: number;
  projectId: number;
  scanId: number | null;
  fileId: number | null;
  ruleId: string | null;
  title: string;
  description: string;
  type: string;
  severity: string;
  status: string;
  evidence: string | null;
  sourceLocation: any;
  lineNumber: number | null;
  columnNumber: number | null;
  reviewedBy: number | null;
  reviewedAt: Date | null;
  createdAt: Date | null;
  updatedAt: Date | null;
};

const toFindingJson = (finding: FindingColumn): FindingColumn => ({
  id: finding.id,
  projectId: finding.projectId,
  scanId: finding.scanId,
  fileId: finding.fileId,
  ruleId: finding.ruleId,
  title: finding.title,
  description: finding.description,
  type: finding.type,
  severity: finding.severity,
  status: finding.status,
  evidence: finding.evidence,
  sourceLocation: finding.sourceLocation,
  lineNumber: finding.lineNumber,
  columnNumber: finding.columnNumber,
  reviewedBy: finding.reviewedBy,
  reviewedAt: finding.reviewedAt,
  createdAt: finding.createdAt,
  updatedAt: finding.updatedAt,
});

const validateFileOwnership = async (
  fileId: number,
  ownerId: number,
): Promise<void> => {
  const file = await JsFileModel.find({ id: fileId });
  if (!file) throwNotFoundError("File");
  if ((file as any).projectId) {
    const project = await ProjectModel.find({ id: (file as any).projectId });
    if (!project || (project as any).ownerId !== ownerId) {
      throwErrorOnValidation("Access denied");
    }
  }
};

const runStaticAnalysis = async (
  input: unknown,
  ownerId: number,
): Promise<{
  scanId: number | null;
  fileId: number;
  findings: FindingColumn[];
  rulesRun: number;
}> => {
  const parsed = runStaticAnalysisValidationSchema.safeParse(input);
  if (!parsed.success) {
    throwErrorOnValidation(parsed.error);
  }

  const { file_id, scan_id, rules } = parsed.data!;

  await validateFileOwnership(file_id, ownerId);

  const file = await JsFileModel.find({ id: file_id });
  if (!file) throwNotFoundError("File");

  const projectId = (file as any).projectId;

  // Verify scan belongs to same project if provided
  if (scan_id) {
    const ReconModel = await import("@/modules/recon/model");
    const scanRecord = await ReconModel.default.getScanById(scan_id);
    if (!scanRecord || (scanRecord as any).projectId !== projectId) {
      throwErrorOnValidation("Scan does not belong to this project's file");
    }
  }

  // Read file content
  const fs = await import("fs");
  const path = await import("path");
  if (!fs.existsSync((file as any).storagePath)) {
    throwNotFoundError("File content on disk");
  }
  const code = fs.readFileSync((file as any).storagePath, "utf-8");

  // Get rules
  const allRules = getAllRules();
  const activeRules = rules
    ? allRules.filter((r) => rules.includes(r.id))
    : allRules;

  // Run detection
  const results = runRegexDetection(
    code,
    file_id,
    projectId,
    (file as any).originalName,
    activeRules,
  );

  // Delete existing findings for this scan/file if re-running
  if (scan_id) {
    await StaticAnalysisModel.deleteForScan(scan_id, file_id);
  }

  // Create findings
  const findingInserts = results.map((r) => ({
    project_id: projectId,
    scan_id: scan_id ?? null,
    file_id,
    rule_id: r.ruleId,
    title: r.title,
    description: r.description,
    type: r.type as any,
    severity: r.severity as any,
    status: "pending" as any,
    evidence: r.evidence,
    source_location: r.sourceLocation,
    line_number: r.lineNumber,
    column_number: r.columnNumber,
    reviewed_by: null,
    reviewed_at: null,
  }));

  const created = await StaticAnalysisModel.createManyFindings(findingInserts);

  return {
    scanId: scan_id ?? null,
    fileId: file_id,
    findings: (created as FindingColumn[]).map(toFindingJson),
    rulesRun: activeRules.length,
  };
};

const listFindings = async (
  params: unknown,
  ownerId: number,
  project_id?: number | string,
): Promise<any> => {
  const parsed = listFindingsValidationSchema.safeParse(params ?? {});
  if (!parsed.success) throwErrorOnValidation(parsed.error);

  const targetProjectId =
    project_id !== undefined ? Number(project_id) : undefined;
  if (targetProjectId) {
    const project = await ProjectModel.find({ id: targetProjectId });
    if (!project || (project as any).ownerId !== ownerId) {
      throwErrorOnValidation("Access denied");
    }
  }

  const result = await StaticAnalysisModel.listForProject(
    targetProjectId || 0,
    parsed.data!.page,
    parsed.data!.limit,
    {
      type: parsed.data!.type,
      severity: parsed.data!.severity,
      status: parsed.data!.status,
    },
  );

  return {
    ...result,
    items: result.items.map(toFindingJson),
  };
};

const getFindingById = async (
  findingId: number,
  ownerId: number,
): Promise<FindingColumn> => {
  const finding = await StaticAnalysisModel.getById(findingId);
  if (!finding) throwNotFoundError("Finding");
  const project = await ProjectModel.find({ id: (finding as any).projectId });
  if (!project || (project as any).ownerId !== ownerId) {
    throwErrorOnValidation("Access denied");
  }
  return toFindingJson(finding);
};

const updateFindingStatus = async (
  findingId: number,
  ownerId: number,
  input: unknown,
): Promise<FindingColumn> => {
  const parsed = updateFindingStatusValidationSchema.safeParse(input);
  if (!parsed.success) throwErrorOnValidation(parsed.error);

  const existing = await StaticAnalysisModel.getById(findingId);
  if (!existing) throwNotFoundError("Finding");
  const project = await ProjectModel.find({ id: (existing as any).projectId });
  if (!project || (project as any).ownerId !== ownerId) {
    throwErrorOnValidation("Access denied");
  }

  const updated = await StaticAnalysisModel.updateStatus(
    findingId,
    parsed.data!.status,
    ownerId,
  );
  if (!updated) throwNotFoundError("Finding");
  return toFindingJson(updated);
};

const getRules = (): { rules: ReturnType<typeof getAllRules> } => {
  return { rules: getAllRules() };
};

export default {
  runStaticAnalysis,
  listFindings,
  getFindingById,
  updateFindingStatus,
  getRules,
};
