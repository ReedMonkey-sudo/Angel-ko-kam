import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import { validateTargetUrl } from "@/config/security";
import DynamicScanModel from "./model";
import ReconModel from "@/modules/recon/model";
import ProjectModel from "@/modules/project/model";
import { finding } from "@/config/db/schema";
import db from "@/config/db/index";
import {
  runDynamicAnalysisValidationSchema,
  paginationValidationSchema,
} from "./validators";

import { chromium } from "playwright";
import { and, eq } from "drizzle-orm";

type DynamicScanResultColumn = {
  id: number;
  scanId: number;
  projectId: number;
  targetUrl: string;
  pageTitle: string | null;
  consoleErrors: any[];
  networkErrors: any[];
  cookies: any[];
  externalLinks: string[];
  forms: any[];
  hasInsecureCookies: boolean;
  hasMixedContent: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
};

const toResultJson = (result: any): DynamicScanResultColumn => ({
  id: result.id,
  scanId: result.scanId,
  projectId: result.projectId,
  targetUrl: result.targetUrl,
  pageTitle: result.pageTitle,
  consoleErrors: result.consoleErrors as any[],
  networkErrors: result.networkErrors as any[],
  cookies: result.cookies as any[],
  externalLinks: result.externalLinks as string[],
  forms: result.forms as any[],
  hasInsecureCookies: result.hasInsecureCookies,
  hasMixedContent: result.hasMixedContent,
  createdAt: result.createdAt,
  updatedAt: result.updatedAt,
});

const validateProjectOwnership = async (
  projectId: number,
  ownerId: number,
): Promise<void> => {
  const project = await ProjectModel.find({ id: projectId });
  if (!project) throwNotFoundError("Project");
  if ((project as any).ownerId !== ownerId) {
    throwErrorOnValidation("You do not own this project");
  }
};

const runDynamicAnalysis = async (
  input: unknown,
  ownerId: number,
): Promise<{
  result: DynamicScanResultColumn;
  findings: any[];
}> => {
  const parsed = runDynamicAnalysisValidationSchema.safeParse(input);
  if (!parsed.success) {
    throwErrorOnValidation(parsed.error);
  }

  const { scan_id, target_url, timeout } = parsed.data!;

  const scan = await ReconModel.getScanById(scan_id);
  if (!scan) throwNotFoundError("Scan");

  const projectId = (scan as any).projectId;
  await validateProjectOwnership(projectId, ownerId);

  const urlValidation = validateTargetUrl(target_url);
  if (!urlValidation.valid) {
    throwErrorOnValidation(urlValidation.error || "Invalid target URL");
  }

  const targetUrl = urlValidation.url!.href;

  const browser = await chromium.launch({
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-accelerated-2d-canvas",
      "--no-first-run",
      "--no-zygote",
      "--single-process",
      "--disable-gpu",
    ],
    headless: true,
    timeout,
  });

  const page = await browser.newPage();

  const consoleErrors: any[] = [];
  const networkErrors: any[] = [];
  const cookies: any[] = [];
  const externalLinks: string[] = [];
  const forms: any[] = [];

  page.on("console", (msg: any) => {
    if (msg.type() === "error" || msg.type() === "warning") {
      consoleErrors.push({
        type: msg.type(),
        text: msg.text(),
      });
    }
  });

  page.on("requestfailed", (request: any) => {
    networkErrors.push({
      url: request.url(),
      method: request.method(),
      failure: request.failure()?.errorText || "Unknown failure",
    });
  });

  page.on("response", (response: any) => {
    if (response.status() >= 400) {
      networkErrors.push({
        url: response.url(),
        status: response.status(),
        statusText: response.statusText(),
        method: response.request().method(),
      });
    }
  });

  try {
    await page.goto(targetUrl, {
      waitUntil: "domcontentloaded",
      timeout,
    });

    const pageTitle = await page.title();
    const pageCookies = await page.context().cookies();
    cookies.push(...pageCookies);

    const hasInsecureCookies = pageCookies.some((c: any) => !c.secure);

    const pageUrl = page.url();
    const isHttps = pageUrl.startsWith("https:");
    let hasMixedContent = false;
    if (isHttps) {
      const httpResources: string[] = await page.evaluate(() => {
        const resources: string[] = [];
        const selectors = [
          'img[src^="http:"]',
          'script[src^="http:"]',
          'link[href^="http:"]',
          'iframe[src^="http:"]',
        ];
        const doc: any = (globalThis as any).document;
        for (const sel of selectors) {
          const els = doc.querySelectorAll(sel);
          for (const el of els) {
            const src =
              el.getAttribute("src") || el.getAttribute("href");
            if (src) resources.push(src);
          }
        }
        return resources;
      });
      hasMixedContent = httpResources.length > 0;
      if (hasMixedContent) {
        networkErrors.push({
          type: "mixed_content",
          resources: httpResources.slice(0, 10),
        });
      }
    }

    const links: string[] = await page.evaluate((baseUrl: string) => {
      const links: string[] = [];
      const doc: any = (globalThis as any).document;
      const els = doc.querySelectorAll("a[href]");
      for (const el of els) {
        const href = el.getAttribute("href");
        if (!href) continue;
        try {
          const url = new URL(href, baseUrl);
          const base = new URL(baseUrl);
          if (url.hostname !== base.hostname) {
            links.push(url.href);
          }
        } catch {
          // skip invalid URLs
        }
      }
      return links;
    }, pageUrl);
    externalLinks.push(...links.slice(0, 50));

    const pageForms: any[] = await page.evaluate(() => {
      const forms: any[] = [];
      const doc: any = (globalThis as any).document;
      const els = doc.querySelectorAll("form");
      for (const el of els) {
        forms.push({
          action: el.getAttribute("action") || "",
          method: el.getAttribute("method") || "GET",
          id: el.getAttribute("id") || "",
          name: el.getAttribute("name") || "",
          inputs: Array.from(el.querySelectorAll("input")).map(
            (inp: any) => ({
              type: inp.getAttribute("type") || "text",
              name: inp.getAttribute("name") || "",
            }),
          ),
        });
      }
      return forms;
    });
    forms.push(...pageForms.slice(0, 20));

    const created = await DynamicScanModel.create({
      scan_id,
      project_id: projectId,
      target_url: targetUrl,
      page_title: pageTitle || null,
      console_errors: consoleErrors,
      network_errors: networkErrors,
      cookies,
      external_links: externalLinks,
      forms,
      has_insecure_cookies: hasInsecureCookies,
      has_mixed_content: hasMixedContent,
    });

    if (!created) throw new Error("Failed to create dynamic scan result");

    const findingInserts: any[] = [];

    if (hasInsecureCookies) {
      findingInserts.push({
        project_id: projectId,
        scan_id,
        rule_id: "DYNAMIC-001",
        title: "Insecure Cookies Detected",
        description:
          "One or more cookies are set without the Secure flag, which may expose them to interception over non-HTTPS connections.",
        type: "dynamic",
        severity: "medium",
        status: "pending",
        evidence: `Found ${cookies.filter((c: any) => !c.secure).length} insecure cookie(s) out of ${cookies.length} total`,
        source_location: { url: targetUrl },
        line_number: null,
        column_number: null,
        reviewed_by: null,
        reviewed_at: null,
      });
    }

    if (hasMixedContent) {
      findingInserts.push({
        project_id: projectId,
        scan_id,
        rule_id: "DYNAMIC-002",
        title: "Mixed Content Detected",
        description:
          "HTTPS page loads resources over HTTP, which can be intercepted or blocked by browsers.",
        type: "dynamic",
        severity: "medium",
        status: "pending",
        evidence: `Mixed content resources detected on ${targetUrl}`,
        source_location: { url: targetUrl },
        line_number: null,
        column_number: null,
        reviewed_by: null,
        reviewed_at: null,
      });
    }

    const jsErrors = consoleErrors.filter((e: any) => e.type === "error");
    if (jsErrors.length > 0) {
      findingInserts.push({
        project_id: projectId,
        scan_id,
        rule_id: "DYNAMIC-003",
        title: "JavaScript Console Errors",
        description: "JavaScript errors were detected during page execution.",
        type: "dynamic",
        severity: "low",
        status: "pending",
        evidence: `${jsErrors.length} console error(s) detected`,
        source_location: { url: targetUrl },
        line_number: null,
        column_number: null,
        reviewed_by: null,
        reviewed_at: null,
      });
    }

    const failedRequests = networkErrors.filter(
      (e: any) => e.status && e.status >= 400,
    );
    if (failedRequests.length > 0) {
      findingInserts.push({
        project_id: projectId,
        scan_id,
        rule_id: "DYNAMIC-004",
        title: "Failed Network Requests",
        description:
          "One or more network requests failed with HTTP error status codes.",
        type: "dynamic",
        severity: "low",
        status: "pending",
        evidence: `${failedRequests.length} failed request(s)`,
        source_location: { url: targetUrl },
        line_number: null,
        column_number: null,
        reviewed_by: null,
        reviewed_at: null,
      });
    }

    await db.delete(finding).where(and(eq(finding.scan_id, scan_id), eq(finding.type, "dynamic")));
    if (findingInserts.length > 0) {
      await db.insert(finding).values(findingInserts);
    }

    const result = toResultJson(created);
    return { result, findings: findingInserts };
  } catch (err: any) {
    throw new Error(`Dynamic analysis failed: ${err.message}`);
  } finally {
    await browser.close().catch(() => {});
  }
};

const getResultById = async (
  resultId: number,
  ownerId: number,
): Promise<DynamicScanResultColumn> => {
  const result = await DynamicScanModel.getById(resultId);
  if (!result) throwNotFoundError("Dynamic scan result");
  const project = await ProjectModel.find({ id: (result as any).projectId });
  if (!project || (project as any).ownerId !== ownerId) {
    throwErrorOnValidation("Access denied");
  }
  return toResultJson(result);
};

const listResults = async (
  params: unknown,
  ownerId: number,
  project_id?: number | string,
): Promise<any> => {
  const parsed = paginationValidationSchema.safeParse(params ?? {});
  if (!parsed.success) throwErrorOnValidation(parsed.error);

  const targetProjectId =
    project_id !== undefined ? Number(project_id) : undefined;
  if (targetProjectId) {
    const project = await ProjectModel.find({ id: targetProjectId });
    if (!project || (project as any).ownerId !== ownerId) {
      throwErrorOnValidation("Access denied");
    }
  }

  return DynamicScanModel.listForProject(
    targetProjectId || 0,
    parsed.data!.page,
    parsed.data!.limit,
  );
};

export default {
  runDynamicAnalysis,
  getResultById,
  listResults,
};
