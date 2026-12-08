import dynamicScanResults from "./schema";

const selectQuery = {
  id: dynamicScanResults.id,
  scanId: dynamicScanResults.scan_id,
  projectId: dynamicScanResults.project_id,
  targetUrl: dynamicScanResults.target_url,
  pageTitle: dynamicScanResults.page_title,
  consoleErrors: dynamicScanResults.console_errors,
  networkErrors: dynamicScanResults.network_errors,
  cookies: dynamicScanResults.cookies,
  externalLinks: dynamicScanResults.external_links,
  forms: dynamicScanResults.forms,
  hasInsecureCookies: dynamicScanResults.has_insecure_cookies,
  hasMixedContent: dynamicScanResults.has_mixed_content,
  createdAt: dynamicScanResults.created_at,
  updatedAt: dynamicScanResults.updated_at,
};

export default { selectQuery };
