import { parse as acornParse, type Node } from "acorn";

export interface AstRule {
  id: string;
  name: string;
  description: string;
  severity: "info" | "low" | "medium" | "high" | "critical";
  category: string;
  confidence: "low" | "medium" | "high";
}

export interface AstFinding {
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
  nodeType: string;
}

const getLocation = (node: Node): { start: number; end: number; line: number; column: number } => {
  const loc = node.loc;
  const range = (node as any).range;
  if (!loc) {
    return { start: 0, end: 0, line: 0, column: 0 };
  }
  return {
    start: range ? range[0] : 0,
    end: range ? range[1] : 0,
    line: loc.start.line,
    column: loc.start.column,
  };
};

const getNodeSource = (code: string, node: Node): string => {
  const loc = node.loc;
  const range = (node as any).range;
  if (!loc || !range) return "";
  const start = range[0];
  const end = range[1];
  return code.slice(start, end);
};

export const AST_RULES: AstRule[] = [
  {
    id: "AST-001",
    name: "Function Constructor",
    description: "Use of new Function() which can execute arbitrary code (eval-like)",
    severity: "high",
    category: "dangerous_api",
    confidence: "high",
  },
  {
    id: "AST-002",
    name: "setTimeout with String",
    description: "setTimeout called with string argument",
    severity: "medium",
    category: "dangerous_api",
    confidence: "high",
  },
  {
    id: "AST-003",
    name: "setInterval with String",
    description: "setInterval called with string argument",
    severity: "medium",
    category: "dangerous_api",
    confidence: "high",
  },
  {
    id: "AST-004",
    name: "eval Call",
    description: "Direct eval() call detected",
    severity: "high",
    category: "dangerous_api",
    confidence: "high",
  },
  {
    id: "AST-005",
    name: "with Statement",
    description: "Use of with statement which can obscure variable scope",
    severity: "low",
    category: "bad_practice",
    confidence: "high",
  },
  {
    id: "AST-006",
    name: "Document Write",
    description: "document.write() can lead to XSS vulnerabilities",
    severity: "medium",
    category: "xss",
    confidence: "high",
  },
  {
    id: "AST-007",
    name: "innerHTML Assignment",
    description: "Assignment to innerHTML property can lead to XSS",
    severity: "medium",
    category: "xss",
    confidence: "high",
  },
  {
    id: "AST-008",
    name: "LocalStorage Access",
    description: "Access to localStorage which may store sensitive data",
    severity: "low",
    category: "sensitive_storage",
    confidence: "medium",
  },
  {
    id: "AST-009",
    name: "SessionStorage Access",
    description: "Access to sessionStorage which may store sensitive data",
    severity: "low",
    category: "sensitive_storage",
    confidence: "medium",
  },
  {
    id: "AST-010",
    name: "Location Assignment",
    description: "Assignment to window.location may lead to open redirect",
    severity: "low",
    category: "redirect",
    confidence: "medium",
  },
  {
    id: "AST-011",
    name: "Console Debug",
    description: "Console debug statements left in code",
    severity: "info",
    category: "information_disclosure",
    confidence: "high",
  },
  {
    id: "AST-012",
    name: "Dynamic Import",
    description: "Dynamic import() detected",
    severity: "info",
    category: "dynamic_code",
    confidence: "medium",
  },
];

export function getAstRules(): AstRule[] {
  return AST_RULES;
}

export function getAstRuleById(id: string): AstRule | undefined {
  return AST_RULES.find((r) => r.id === id);
}

export function runAstDetection(
  code: string,
  fileId: number,
  projectId: number,
  sourceFile: string,
  rules?: AstRule[],
): AstFinding[] {
  const activeRules = rules || AST_RULES;
  const ruleSet = new Set(activeRules.map((r) => r.id));
  const findings: AstFinding[] = [];

  let ast: Node;
  try {
    ast = acornParse(code, {
      ecmaVersion: 2022,
      sourceType: "module",
      locations: true,
      ranges: true,
    });
  } catch {
    try {
      ast = acornParse(code, {
        ecmaVersion: 2022,
        sourceType: "script",
        locations: true,
        ranges: true,
      });
    } catch {
      return findings;
    }
  }

  const visit = (node: Node): void => {
    if (!node || typeof node !== "object") return;

    const nodeType = node.type;

    // Check for new Function() constructor
    if (
      nodeType === "NewExpression" &&
      ruleSet.has("AST-001")
    ) {
      const callee = (node as any).callee;
      if (callee && callee.type === "Identifier" && callee.name === "Function") {
        const loc = getLocation(node);
        findings.push({
          ruleId: "AST-001",
          title: "Function Constructor",
          description: "Use of new Function() which can execute arbitrary code",
          type: "ast",
          severity: "high",
          category: "dangerous_api",
          confidence: "high",
          evidence: getNodeSource(code, node),
          lineNumber: loc.line,
          columnNumber: loc.column,
          sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
          nodeType,
        });
      }
    }

    // Check for setTimeout/setInterval with string argument
    if (
      (nodeType === "CallExpression") &&
      (ruleSet.has("AST-002") || ruleSet.has("AST-003"))
    ) {
      const callee = (node as any).callee;
      const args = (node as any).arguments || [];
      if (callee && callee.type === "Identifier") {
        const funcName = callee.name;
        const firstArg = args[0];
        const isStringArg =
          firstArg && firstArg.type === "Literal" && typeof firstArg.value === "string";

        if (funcName === "setTimeout" && isStringArg && ruleSet.has("AST-002")) {
          const loc = getLocation(node);
          findings.push({
            ruleId: "AST-002",
            title: "setTimeout with String",
            description: "setTimeout called with string argument",
            type: "ast",
            severity: "medium",
            category: "dangerous_api",
            confidence: "high",
            evidence: getNodeSource(code, node),
            lineNumber: loc.line,
            columnNumber: loc.column,
            sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
            nodeType,
          });
        }

        if (funcName === "setInterval" && isStringArg && ruleSet.has("AST-003")) {
          const loc = getLocation(node);
          findings.push({
            ruleId: "AST-003",
            title: "setInterval with String",
            description: "setInterval called with string argument",
            type: "ast",
            severity: "medium",
            category: "dangerous_api",
            confidence: "high",
            evidence: getNodeSource(code, node),
            lineNumber: loc.line,
            columnNumber: loc.column,
            sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
            nodeType,
          });
        }
      }
    }

    // Check for eval()
    if (
      nodeType === "CallExpression" &&
      ruleSet.has("AST-004")
    ) {
      const callee = (node as any).callee;
      if (callee && callee.type === "Identifier" && callee.name === "eval") {
        const loc = getLocation(node);
        findings.push({
          ruleId: "AST-004",
          title: "eval Call",
          description: "Direct eval() call detected",
          type: "ast",
          severity: "high",
          category: "dangerous_api",
          confidence: "high",
          evidence: getNodeSource(code, node),
          lineNumber: loc.line,
          columnNumber: loc.column,
          sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
          nodeType,
        });
      }
    }

    // Check for with statement
    if (nodeType === "WithStatement" && ruleSet.has("AST-005")) {
      const loc = getLocation(node);
      findings.push({
        ruleId: "AST-005",
        title: "with Statement",
        description: "Use of with statement which can obscure variable scope",
        type: "ast",
        severity: "low",
        category: "bad_practice",
        confidence: "high",
        evidence: getNodeSource(code, node),
        lineNumber: loc.line,
        columnNumber: loc.column,
        sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
        nodeType,
      });
    }

    // Check for document.write()
    if (
      nodeType === "CallExpression" &&
      ruleSet.has("AST-006")
    ) {
      const callee = (node as any).callee;
      if (
        callee &&
        callee.type === "MemberExpression" &&
        (callee as any).object &&
        (callee as any).object.type === "Identifier" &&
        (callee as any).object.name === "document" &&
        (callee as any).property &&
        (callee as any).property.name === "write"
      ) {
        const loc = getLocation(node);
        findings.push({
          ruleId: "AST-006",
          title: "Document Write",
          description: "document.write() can lead to XSS vulnerabilities",
          type: "ast",
          severity: "medium",
          category: "xss",
          confidence: "high",
          evidence: getNodeSource(code, node),
          lineNumber: loc.line,
          columnNumber: loc.column,
          sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
          nodeType,
        });
      }
    }

    // Check for innerHTML assignment
    if (
      nodeType === "AssignmentExpression" &&
      ruleSet.has("AST-007")
    ) {
      const left = (node as any).left;
      if (
        left &&
        left.type === "MemberExpression" &&
        (left as any).property &&
        (left as any).property.name === "innerHTML"
      ) {
        const loc = getLocation(node);
        findings.push({
          ruleId: "AST-007",
          title: "innerHTML Assignment",
          description: "Assignment to innerHTML property can lead to XSS",
          type: "ast",
          severity: "medium",
          category: "xss",
          confidence: "high",
          evidence: getNodeSource(code, node),
          lineNumber: loc.line,
          columnNumber: loc.column,
          sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
          nodeType,
        });
      }
    }

    // Check for localStorage/sessionStorage access
    if (
      nodeType === "MemberExpression" &&
      (ruleSet.has("AST-008") || ruleSet.has("AST-009"))
    ) {
      const object = (node as any).object;
      const property = (node as any).property;
      if (object && object.type === "Identifier") {
        const objName = object.name;
        const propName = property?.name;

        if (
          objName === "localStorage" &&
          ruleSet.has("AST-008")
        ) {
          const loc = getLocation(node);
          findings.push({
            ruleId: "AST-008",
            title: "LocalStorage Access",
            description: "Access to localStorage which may store sensitive data",
            type: "ast",
            severity: "low",
            category: "sensitive_storage",
            confidence: "medium",
            evidence: getNodeSource(code, node),
            lineNumber: loc.line,
            columnNumber: loc.column,
            sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
            nodeType,
          });
        }

        if (
          objName === "sessionStorage" &&
          ruleSet.has("AST-009")
        ) {
          const loc = getLocation(node);
          findings.push({
            ruleId: "AST-009",
            title: "SessionStorage Access",
            description: "Access to sessionStorage which may store sensitive data",
            type: "ast",
            severity: "low",
            category: "sensitive_storage",
            confidence: "medium",
            evidence: getNodeSource(code, node),
            lineNumber: loc.line,
            columnNumber: loc.column,
            sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
            nodeType,
          });
        }
      }
    }

    // Check for location assignment
    if (
      nodeType === "AssignmentExpression" &&
      ruleSet.has("AST-010")
    ) {
      const left = (node as any).left;
      if (
        left &&
        left.type === "MemberExpression" &&
        (left as any).property &&
        (left as any).property.name === "location"
      ) {
        const loc = getLocation(node);
        findings.push({
          ruleId: "AST-010",
          title: "Location Assignment",
          description: "Assignment to window.location may lead to open redirect",
          type: "ast",
          severity: "low",
          category: "redirect",
          confidence: "medium",
          evidence: getNodeSource(code, node),
          lineNumber: loc.line,
          columnNumber: loc.column,
          sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
          nodeType,
        });
      }
    }

    // Check for console.debug/info/log/warn/error
    if (
      nodeType === "CallExpression" &&
      ruleSet.has("AST-011")
    ) {
      const callee = (node as any).callee;
      if (
        callee &&
        callee.type === "MemberExpression" &&
        (callee as any).object &&
        (callee as any).object.type === "Identifier" &&
        (callee as any).object.name === "console" &&
        (callee as any).property &&
        (callee as any).property.name &&
        ["log", "debug", "info", "warn", "error"].includes(
          (callee as any).property.name,
        )
      ) {
        const loc = getLocation(node);
        findings.push({
          ruleId: "AST-011",
          title: "Console Debug",
          description: "Console debug statements left in code",
          type: "ast",
          severity: "info",
          category: "information_disclosure",
          confidence: "high",
          evidence: getNodeSource(code, node),
          lineNumber: loc.line,
          columnNumber: loc.column,
          sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
          nodeType,
        });
      }
    }

    // Check for dynamic import()
    if (
      nodeType === "ImportExpression" &&
      ruleSet.has("AST-012")
    ) {
      const loc = getLocation(node);
      findings.push({
        ruleId: "AST-012",
        title: "Dynamic Import",
        description: "Dynamic import() detected",
        type: "ast",
        severity: "info",
        category: "dynamic_code",
        confidence: "medium",
        evidence: getNodeSource(code, node),
        lineNumber: loc.line,
        columnNumber: loc.column,
        sourceLocation: { start: loc.start, end: loc.end, line: loc.line, column: loc.column },
        nodeType,
      });
    }

    // Recurse into child nodes
    for (const key of Object.keys(node)) {
      const value = (node as any)[key];
      if (Array.isArray(value)) {
        for (const child of value) {
          if (child && typeof child.type === "string") {
            visit(child);
          }
        }
      } else if (value && typeof value.type === "string") {
        visit(value);
      }
    }
  };

  visit(ast);
  return findings;
}

export function parseAstSafely(code: string): { ast: Node | null; error: string | null } {
  try {
    const ast = acornParse(code, {
      ecmaVersion: 2022,
      sourceType: "module",
      locations: true,
      ranges: true,
    });
    return { ast, error: null };
  } catch {
    try {
      const ast = acornParse(code, {
        ecmaVersion: 2022,
        sourceType: "script",
        locations: true,
        ranges: true,
      });
      return { ast, error: null };
    } catch (err: any) {
      return { ast: null, error: err.message || "Failed to parse JavaScript" };
    }
  }
}
