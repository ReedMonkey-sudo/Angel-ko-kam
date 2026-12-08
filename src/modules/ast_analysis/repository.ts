import { finding } from "@/config/db/schema";

const selectQuery = {
  id: finding.id,
  projectId: finding.project_id,
  scanId: finding.scan_id,
  fileId: finding.file_id,
  ruleId: finding.rule_id,
  title: finding.title,
  description: finding.description,
  type: finding.type,
  severity: finding.severity,
  status: finding.status,
  evidence: finding.evidence,
  sourceLocation: finding.source_location,
  lineNumber: finding.line_number,
  columnNumber: finding.column_number,
  reviewedBy: finding.reviewed_by,
  reviewedAt: finding.reviewed_at,
  createdAt: finding.created_at,
  updatedAt: finding.updated_at,
};

export default { selectQuery };
