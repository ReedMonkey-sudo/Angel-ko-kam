const PRIVATE_IP_PATTERNS = [
  /^127\./,
  /^10\./,
  /^172\.(1[6-9]|2[0-9]|3[01])\./,
  /^192\.168\./,
  /^::1$/,
  /^fc00:/,
  /^fe80:/,
  /^169\.254\./,
  /^100\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\./,
  /^::ffff:(?:127\.|10\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2[0-9]|3[01])\.)/,
  /^0x/,
  /^[0-9]+$/,
  /^0\.0\.0\.0$/,
];

export function isPrivateIp(hostname: string): boolean {
  if (hostname === "localhost" || hostname === "::1") {
    return true;
  }
  const ipMatch = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
  if (!ipMatch) return false;
  return PRIVATE_IP_PATTERNS.some((pattern) => pattern.test(hostname));
}

export function isValidHttpUrl(input: string): boolean {
  try {
    const parsed = new URL(input);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export interface UrlValidationResult {
  valid: boolean;
  url?: URL;
  error?: string;
}

export function validateTargetUrl(input: string): UrlValidationResult {
  if (!input || typeof input !== "string") {
    return { valid: false, error: "URL is required" };
  }

  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, error: "URL is required" };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: "Invalid URL format" };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { valid: false, error: "Only http and https URLs are allowed" };
  }

  if (!parsed.hostname) {
    return { valid: false, error: "URL must have a hostname" };
  }
  if (parsed.username || parsed.password) {
    return { valid: false, error: "URLs with embedded credentials are not allowed" };
  }

  if (isPrivateIp(parsed.hostname)) {
    return {
      valid: false,
      error: "Access to private or internal network addresses is not allowed",
    };
  }

  return { valid: true, url: parsed };
}

export function isSameScope(targetUrl: string, candidateUrl: string): boolean {
  try {
    const target = new URL(targetUrl);
    const candidate = new URL(candidateUrl);
    return (
      target.hostname === candidate.hostname &&
      target.protocol === candidate.protocol
    );
  } catch {
    return false;
  }
}

export function resolveUrl(base: string, relative: string): string {
  try {
    return new URL(relative, base).href;
  } catch {
    return relative;
  }
}

export function extractScriptUrls(html: string): string[] {
  const urls: string[] = [];
  const regex = /<script[^>]+src=["']([^"']+)["']/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    if (match[1]) {
      urls.push(match[1]);
    }
  }
  return urls;
}
