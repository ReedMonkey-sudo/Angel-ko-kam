export interface DetectionRule {
  id: string;
  name: string;
  description: string;
  type: "regex" | "ast" | "dynamic" | "llm";
  severity: "info" | "low" | "medium" | "high" | "critical";
  pattern: RegExp;
  category: string;
  confidence: "low" | "medium" | "high";
}

export const REGEX_RULES: DetectionRule[] = [
  {
    id: "REGEX-001",
    name: "Hardcoded API Key",
    description: "Potential hardcoded API key or secret detected in source code",
    type: "regex",
    severity: "high",
    pattern:
      /(?:api[_-]?key|apikey|API_KEY)\s*[:=]\s*["']([A-Za-z0-9_\-]{20,})["']/gi,
    category: "sensitive_information",
    confidence: "medium",
  },
  {
    id: "REGEX-002",
    name: "Hardcoded Password",
    description: "Potential hardcoded password detected in source code",
    type: "regex",
    severity: "high",
    pattern: /(?:password|passwd|pwd)\s*[:=]\s*["']([^"']{6,})["']/gi,
    category: "sensitive_information",
    confidence: "medium",
  },
  {
    id: "REGEX-003",
    name: "Hardcoded Secret",
    description: "Potential hardcoded secret or token detected",
    type: "regex",
    severity: "high",
    pattern:
      /(?:secret|access[_-]?token|auth[_-]?token|private[_-]?key)\s*[:=]\s*["']([A-Za-z0-9_\-]{20,})["']/gi,
    category: "sensitive_information",
    confidence: "medium",
  },
  {
    id: "REGEX-004",
    name: "AWS Access Key",
    description: "Potential AWS access key ID detected",
    type: "regex",
    severity: "critical",
    pattern: /AKIA[0-9A-Z]{16}/g,
    category: "sensitive_information",
    confidence: "high",
  },
  {
    id: "REGEX-005",
    name: "AWS Secret Key",
    description: "Potential AWS secret access key detected",
    type: "regex",
    severity: "critical",
    pattern: /(?:"|')?(?:aws[_-]?secret[_-]?access[_-]?key|AWS_SECRET)["']?\s*[:=]\s*["']?([A-Za-z0-9/+=]{40})["']?/gi,
    category: "sensitive_information",
    confidence: "high",
  },
  {
    id: "REGEX-006",
    name: "Private Key",
    description: "Potential private key block detected",
    type: "regex",
    severity: "critical",
    pattern: /-----BEGIN\s+(?:RSA\s+)?PRIVATE KEY-----/g,
    category: "sensitive_information",
    confidence: "high",
  },
  {
    id: "REGEX-007",
    name: "Eval Usage",
    description: "Use of eval() which can execute arbitrary code",
    type: "regex",
    severity: "high",
    pattern: /\beval\s*\(/g,
    category: "dangerous_api",
    confidence: "high",
  },
  {
    id: "REGEX-008",
    name: "setTimeout with String",
    description: "setTimeout with string argument (eval-like behavior)",
    type: "regex",
    severity: "medium",
    pattern: /\bsetTimeout\s*\(\s*["']/g,
    category: "dangerous_api",
    confidence: "medium",
  },
  {
    id: "REGEX-009",
    name: "setInterval with String",
    description: "setInterval with string argument (eval-like behavior)",
    type: "regex",
    severity: "medium",
    pattern: /\bsetInterval\s*\(\s*["']/g,
    category: "dangerous_api",
    confidence: "medium",
  },
  {
    id: "REGEX-010",
    name: "innerHTML Assignment",
    description: "Potential XSS via innerHTML assignment",
    type: "regex",
    severity: "medium",
    pattern: /\.innerHTML\s*=/g,
    category: "xss",
    confidence: "medium",
  },
  {
    id: "REGEX-011",
    name: "document.write",
    description: "Use of document.write which can lead to XSS",
    type: "regex",
    severity: "medium",
    pattern: /\bdocument\s*\.\s*write\s*\(/g,
    category: "xss",
    confidence: "medium",
  },
  {
    id: "REGEX-012",
    name: "Location Redirect",
    description: "Potential open redirect via location assignment",
    type: "regex",
    severity: "low",
    pattern: /(?:window\s*\.\s*)?location\s*(?:\.href)?\s*=/g,
    category: "redirect",
    confidence: "low",
  },
  {
    id: "REGEX-013",
    name: "console.log Production",
    description: "console.log statements left in production code",
    type: "regex",
    severity: "info",
    pattern: /\bconsole\s*\.\s*(?:log|debug|info)\s*\(/g,
    category: "information_disclosure",
    confidence: "low",
  },
  {
    id: "REGEX-014",
    name: "localhost Reference",
    description: "Reference to localhost which may indicate development endpoints",
    type: "regex",
    severity: "info",
    pattern: /localhost/g,
    category: "information_disclosure",
    confidence: "low",
  },
  {
    id: "REGEX-015",
    name: "Base64 Encoded Data",
    description: "Potential base64 encoded data which may hide secrets",
    type: "regex",
    severity: "low",
    pattern: /["'][A-Za-z0-9+\/]{20,}={0,2}["']/g,
    category: "obfuscation",
    confidence: "low",
  },
];

export function getRulesByCategory(category: string): DetectionRule[] {
  return REGEX_RULES.filter((r) => r.category === category);
}

export function getAllRules(): DetectionRule[] {
  return REGEX_RULES;
}

export function getRuleById(id: string): DetectionRule | undefined {
  return REGEX_RULES.find((r) => r.id === id);
}

export const DETECTION_CATEGORIES = [
  "sensitive_information",
  "dangerous_api",
  "xss",
  "redirect",
  "information_disclosure",
  "obfuscation",
] as const;

export const DETECTION_SEVERITIES = [
  "info",
  "low",
  "medium",
  "high",
  "critical",
] as const;

export interface RegexMatchResult {
  rule: DetectionRule;
  match: string;
  line: number;
  column: number;
  start: number;
  end: number;
}

export function runRegexDetection(
  code: string,
  fileId: number,
  projectId: number,
  sourceFile: string,
  rules?: DetectionRule[],
): Array<{
  ruleId: string;
  title: string;
  description: string;
  type: string;
  severity: string;
  category: string;
  confidence: string;
  evidence: string;
  lineNumber: number;
  columnNumber: number;
  sourceLocation: {
    start: number;
    end: number;
    line: number;
    column: number;
  };
}> {
  const activeRules = rules || REGEX_RULES;
  const findings: Array<{
    ruleId: string;
    title: string;
    description: string;
    type: string;
    severity: string;
    category: string;
    confidence: string;
    evidence: string;
    lineNumber: number;
    columnNumber: number;
    sourceLocation: {
      start: number;
      end: number;
      line: number;
      column: number;
    };
  }> = [];

  const lines = code.split("\n");

  for (const rule of activeRules) {
    // Clone the regex to avoid lastIndex state issues with global flag
    const regex = new RegExp(rule.pattern.source, rule.pattern.flags);
    let match;
    while ((match = regex.exec(code)) !== null) {
      const matchText = match[0] || "";
      const matchIndex = match.index;

      const before = code.slice(0, matchIndex);
      const beforeLines = before.split("\n");
      const line = beforeLines.length;
      const column = beforeLines[beforeLines.length - 1].length + 1;

      findings.push({
        ruleId: rule.id,
        title: rule.name,
        description: rule.description,
        type: "regex",
        severity: rule.severity,
        category: rule.category,
        confidence: rule.confidence,
        evidence: matchText,
        lineNumber: line,
        columnNumber: column,
        sourceLocation: {
          start: matchIndex,
          end: matchIndex + matchText.length,
          line,
          column,
        },
      });
    }
  }

  return findings;
}
