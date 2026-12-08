import PDFDocument from "pdfkit";
import FindingModel from "@/modules/finding/model";
import ProjectModel from "@/modules/project/model";
import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";

const generateProjectReport = async (projectId: number, ownerId: number) => {
  const project = await ProjectModel.find({ id: projectId });
  if (!project) throwNotFoundError("Project");
  if ((project as any).ownerId !== ownerId) throwErrorOnValidation("Access denied");

  const findings = await FindingModel.list({ projectId }, 1, 100);
  const summary = await FindingModel.summary(projectId);
  const chunks: Buffer[] = [];
  const doc = new PDFDocument({ margin: 50 });
  doc.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
  const completed = new Promise<Buffer>((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });

  doc.fontSize(20).text("JsRecon Security Report", { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(`Project: ${(project as any).name}`);
  doc.text(`Target: ${(project as any).targetUrl || "Not specified"}`);
  doc.text(`Generated: ${new Date().toISOString()}`);
  doc.moveDown();
  doc.fontSize(16).text("Risk Summary");
  doc.fontSize(11);
  for (const row of summary.severity) {
    doc.text(`${String(row.severity).toUpperCase()}: ${row.count}`);
  }
  doc.moveDown();
  doc.fontSize(16).text("Findings");
  for (const finding of findings.items) {
    doc.moveDown(0.5);
    doc.fontSize(12).text(`[${finding.severity.toUpperCase()}] ${finding.title}`);
    doc.fontSize(10).text(finding.description);
    if (finding.evidence) doc.text(`Evidence: ${finding.evidence}`);
  }
  if (findings.items.length === 0) {
    doc.fontSize(11).text("No findings recorded.");
  }
  doc.end();

  const pdf = await completed;
  return {
    kind: "file",
    filename: `jsrecon-project-${projectId}-report.pdf`,
    contentType: "application/pdf",
    buffer: pdf,
  };
};

export default { generateProjectReport };
