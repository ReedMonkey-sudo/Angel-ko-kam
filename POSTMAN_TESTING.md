# JsRecon API - Complete Postman Testing Guide

Use this guide to test every backend endpoint end-to-end in Postman.

## 1. Environment

Create a Postman environment named `JsRecon Local`.

| Variable | Initial value | Description |
|---|---|---|
| `baseUrl` | `http://localhost:9000/api` | API base URL |
| `token` | empty | JWT from login or initial account creation |
| `userId` | empty | Set from user responses |
| `projectId` | empty | Set after project creation |
| `scanId` | empty | Set after recon |
| `fileId` | empty | Set after upload or recon |
| `findingId` | empty | Set after a static/AST/dynamic run |
| `chunkId` | empty | Set after processing |
| `dynamicResultId` | empty | Set after dynamic analysis |
| `conversationId` | empty | Set after AI conversation creation |
| `jobId` | empty | Set after job creation |

For protected requests set the header:

```text
Authorization: Bearer {{token}}
Accept: application/json
```

## 2. Standard response format

Success:

```json
{
  "data": {},
  "message": "SUCCESS"
}
```

Validation/error:

```json
{
  "success": false,
  "error": "Validation Error",
  "message": "Project id: Invalid input"
}
```

Statuses used:

- `200` success
- `404` missing resource
- `422` application validation or access-denied input
- `400` validation failures returned directly by the generic Zod middleware (no current API route uses that middleware)
- `401` missing/invalid bearer token
- `500` unexpected server/database failure; this currently also includes Multer upload errors

## 3. Recommended end-to-end sequence

1. Create the initial user.
2. Log in and store `token`.
3. Create a project.
4. Upload a JavaScript file; start recon as well if you plan to run dynamic analysis (it requires a recon `scan_id`).
5. Process/chunk the file.
6. Run regex, AST, and dynamic analysis.
7. Review findings and summaries.
8. Create AI conversation and interpret a finding.
9. Generate PDF.
10. Queue a background job.
11. Clean up test resources.

Use a public test target for recon/dynamic analysis, not localhost or private IP addresses. `https://example.com` is suitable for URL validation but may not contain JavaScript.

---

# A. Authentication and users

## A1. Create initial account

**Method:** `POST`  
**URL:** `{{baseUrl}}/user`  
**Auth:** None

Body:

```json
{
  "email": "analyst@example.com",
  "password": "StrongPass123!"
}
```

Expected `200`:

```json
{
  "data": {
    "id": 1,
    "email": "analyst@example.com",
    "createdAt": "2026-12-08T00:00:00.000Z",
    "updatedAt": "2026-12-08T00:00:00.000Z"
  },
  "message": "SUCCESS"
}
```

Postman test:

```javascript
pm.test("Initial user created", function () {
  pm.response.to.have.status(200);
  pm.environment.set("userId", pm.response.json().data.id);
});
```

Negative test: call again. Expected `422`, message `The initial user account has already been created`.

## A2. Login

**Method:** `POST`  
**URL:** `{{baseUrl}}/user/login`  
**Auth:** None

Body:

```json
{
  "email": "analyst@example.com",
  "password": "StrongPass123!"
}
```

Expected `200`:

```json
{
  "data": {
    "token": "<JWT>",
    "user": {
      "id": 1,
      "email": "analyst@example.com",
      "createdAt": "2026-12-08T00:00:00.000Z",
      "updatedAt": "2026-12-08T00:00:00.000Z"
    }
  },
  "message": "SUCCESS"
}
```

Postman test:

```javascript
pm.test("Login succeeds", function () {
  pm.response.to.have.status(200);
  pm.environment.set("token", pm.response.json().data.token);
  pm.environment.set("userId", pm.response.json().data.user.id);
});
```

Negative test: wrong password returns `422`, `Invalid credentials`.

## A3. List users

**Method:** `GET`  
**URL:** `{{baseUrl}}/user?page=1&limit=20`  
**Auth:** Bearer

Expected `200`: paginated items containing public user fields. Password must never be returned.

```json
{
  "data": {
    "items": [
      {
        "id": 1,
        "email": "analyst@example.com",
        "createdAt": "...",
        "updatedAt": "..."
      }
    ],
    "page": 1,
    "totalItems": 1,
    "totalPages": 1
  },
  "message": "SUCCESS"
}
```

## A4. Get one user

**Method:** `GET`  
**URL:** `{{baseUrl}}/user/{{userId}}`

Expected `200` and public user fields only.

Negative test: `/user/999999` returns `404`.

## A5. Create additional user

**Method:** `POST`  
**URL:** `{{baseUrl}}/user`
**Auth:** Bearer

Body:

```json
{
  "email": "second@example.com",
  "password": "AnotherPass123!"
}
```

Expected `200` with the new public user fields.

Negative test: repeat the same email. Expected `422`, `A user with this email already exists`.

## A6. Update user

**Method:** `PATCH`  
**URL:** `{{baseUrl}}/user/{{userId}}`

Body:

```json
{
  "email": "lead-analyst@example.com",
  "password": "UpdatedPass123!"
}
```

Expected `200` with updated public user fields.

Postman test:

```javascript
pm.test("User updated", function () {
  pm.response.to.have.status(200);
  pm.expect(pm.response.json().data.email).to.eql("lead-analyst@example.com");
});
```

## A7. Delete user

**Method:** `DELETE`  
**URL:** `{{baseUrl}}/user/{{userId}}`

Expected `200`:

```json
{
  "data": {
    "message": "User deleted successfully"
  },
  "message": "SUCCESS"
}
```

Warning: if this deletes the login owner, create/login again before continuing. Prefer testing this last.

---

# B. Projects

## B1. Create URL project

**Method:** `POST`  
**URL:** `{{baseUrl}}/project`

Body:

```json
{
  "name": "Acme Web Application",
  "description": "Staging JavaScript reconnaissance and security testing",
  "target_type": "url",
  "target_url": "https://example.com"
}
```

Expected `200`:

```json
{
  "data": {
    "id": 1,
    "name": "Acme Web Application",
    "description": "Staging JavaScript reconnaissance and security testing",
    "targetType": "url",
    "targetUrl": "https://example.com",
    "ownerId": 1,
    "status": "active",
    "createdAt": "...",
    "updatedAt": "..."
  },
  "message": "SUCCESS"
}
```

Postman test:

```javascript
pm.test("Project created", function () {
  pm.response.to.have.status(200);
  pm.environment.set("projectId", pm.response.json().data.id);
});
```

Negative test: `target_type: "url"` without `target_url` is allowed by the current validator. The recon endpoint separately requires a URL.

## B2. Create file project

**Method:** `POST`

Body:

```json
{
  "name": "Uploaded JS Project",
  "description": "Static and AST analysis for uploaded scripts",
  "target_type": "file"
}
```

Expected `200` with `targetType: "file"` and `targetUrl: null`.

## B3. List projects

**Method:** `GET`  
**URL:** `{{baseUrl}}/project?page=1&limit=20`

Expected `200`: only projects owned by the authenticated user.

## B4. Get project

**Method:** `GET`  
**URL:** `{{baseUrl}}/project/{{projectId}}`

Expected `200` project details.

Negative test: use another owner's project ID or `999999`; expected `422` for wrong owner or `404` for missing ID.

## B5. Update project

**Method:** `PATCH`  
**URL:** `{{baseUrl}}/project/{{projectId}}`

Body:

```json
{
  "name": "Acme Web Application - Updated",
  "description": "Updated scope",
  "status": "active"
}
```

Allowed status values: `active`, `completed`, `archived`.

Expected `200` with modified fields.

## B6. Delete project

**Method:** `DELETE`  
**URL:** `{{baseUrl}}/project/{{projectId}}`

Expected `200`:

```json
{
  "data": {
    "message": "Project deleted successfully"
  },
  "message": "SUCCESS"
}
```

Run near the end after findings and reports.

---

# C. JavaScript uploads

Create `test-vulnerable.js` for upload:

```javascript
const apiKey = "sk-test-123456789012345";
fetch("https://api.example.com/users");
eval(userInput);

function unsafe(payload) {
  document.innerHTML = payload;
}
```

The multer middleware allows only `.js` files with MIME type `application/javascript` or `text/javascript`, limits each file to 10 MB, and allows at most 10 files per request.

## C1. Upload JavaScript files

**Method:** `POST`  
**URL:** `{{baseUrl}}/js_file/upload`

Configure Postman:

1. Body -> `form-data`
2. Key `project_id`, type text, value `{{projectId}}`
3. Key `files`, type file, select one or more `.js` files

Expected `200`:

```json
{
  "data": [
    {
      "id": 1,
      "projectId": 1,
      "scanId": null,
      "filename": "test-vulnerable_1730000000_abcd1234.js",
      "originalName": "test-vulnerable.js",
      "storagePath": "/absolute/path/uploads/js_files/test-vulnerable_1730000000_abcd1234.js",
      "size": 128,
      "mimeType": "application/javascript",
      "contentHash": "<64-character SHA-256>",
      "isBeautified": false,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ],
  "message": "SUCCESS"
}
```

Postman test:

```javascript
pm.test("JS file uploaded", function () {
  pm.response.to.have.status(200);
  pm.environment.set("fileId", pm.response.json().data[0].id);
});
```

Negative tests:

- Wrong MIME: currently `500`, `Invalid JavaScript file type` (Multer errors are not mapped to validation responses)
- `.txt` file: currently `500`, `Only .js files are allowed`
- Missing `project_id`: `422`, `Valid project_id is required`
- File larger than 10 MB or more than 10 files: currently `500` (Multer limit error)
- Project owned by another user: `422`, `You do not own this project`

## C2. List JavaScript files

**Method:** `GET`  
**URL:** `{{baseUrl}}/js_file?page=1&limit=20&project_id={{projectId}}`

Expected `200`: paginated file metadata.

Backend caveat: the current list service does not check project ownership, so this endpoint is not owner-scoped. The query filters returned `items` by `project_id`, but `totalItems`/`totalPages` are calculated from all files, not just the filtered project. Do not treat this route as safe for cross-user data isolation until the backend is fixed.

## C3. Get JavaScript file

**Method:** `GET`  
**URL:** `{{baseUrl}}/js_file/{{fileId}}`

Expected `200`: the uploaded file metadata.

## C4. Delete JavaScript file

**Method:** `DELETE`  
**URL:** `{{baseUrl}}/js_file/{{fileId}}`

Expected `200`:

```json
{
  "data": {
    "message": "File deleted successfully"
  },
  "message": "SUCCESS"
}
```

---

# D. Reconnaissance

Use a public HTTP/HTTPS URL. Private IPs, localhost, credentials in URL, FTP, and unsupported schemes are rejected.

## D1. Start recon

**Method:** `POST`  
**URL:** `{{baseUrl}}/recon/scan`

Body:

```json
{
  "project_id": 1,
  "target_url": "https://example.com"
}
```

Expected `200`:

```json
{
  "data": {
    "scan": {
      "id": 1,
      "projectId": 1,
      "type": "recon",
      "status": "completed",
      "startedAt": "...",
      "completedAt": "...",
      "error": null,
      "createdAt": "...",
      "updatedAt": "..."
    },
    "files": []
  },
  "message": "SUCCESS"
}
```

`files` contains collected `.js` metadata when same-origin scripts are found.

Postman test:

```javascript
pm.test("Recon scan completed", function () {
  pm.response.to.have.status(200);
  pm.environment.set("scanId", pm.response.json().data.scan.id);
  const files = pm.response.json().data.files;
  if (files.length) pm.environment.set("fileId", files[0].id);
});
```

Negative tests:

- `127.0.0.1` or `localhost`: `422`
- `169.254.169.254`: `422`
- `ftp://example.com`: `422`
- `http://user:pass@example.com`: `422`

## D2. Get recon scan

**Method:** `GET`  
**URL:** `{{baseUrl}}/recon/scan/{{scanId}}`

Expected `200` with `scan` and `files`.

## D3. List recon scans

**Method:** `GET`  
**URL:** `{{baseUrl}}/recon/scan?project_id={{projectId}}&page=1&limit=20`

Expected `200`: paginated scan records for the project.

---

# E. File processing and chunking

## E1. Process/beautify/chunk a file

**Method:** `POST`  
**URL:** `{{baseUrl}}/file_processing/process`

Body:

```json
{
  "file_id": 1,
  "chunk_size": 5000,
  "overlap": 200
}
```

Expected `200`:

```json
{
  "data": {
    "file": {
      "id": 1,
      "projectId": 1,
      "isBeautified": false
    },
    "beautified": "const apiKey = \"sk-test-123456789012345\";\n...",
    "ast": {
      "type": "Program",
      "body": [
        { "type": "VariableDeclaration" },
        { "type": "ExpressionStatement" },
        { "type": "ExpressionStatement" },
        { "type": "FunctionDeclaration" }
      ]
    },
    "chunks": [
      {
        "id": 1,
        "fileId": 1,
        "projectId": 1,
        "chunkIndex": 0,
        "content": "const apiKey = \"sk-test-123456789\";\n",
        "startLine": 1,
        "endLine": 5,
        "startColumn": 1,
        "endColumn": 1,
        "chunkType": "code",
        "sourceFile": "test-vulnerable.js",
        "createdAt": "...",
        "updatedAt": "..."
      }
    ]
  },
  "message": "SUCCESS"
}
```

The database row's `is_beautified` field becomes `true`, but the current process response contains the pre-update file object and therefore returns `false` for `data.file.isBeautified`. Re-fetch the file to observe the persisted value.

Negative tests:

- Missing file: `404`, `File not found`
- Wrong owner: `422`, `Access denied`
- Invalid chunk size over `100000`: `422`
- Negative overlap: `422`

## E2. Get chunks for a file

**Method:** `GET`  
**URL:** `{{baseUrl}}/file_processing/chunks/{{fileId}}`

Expected `200`: array of chunks ordered by `chunkIndex`.

## E3. List chunks

**Method:** `GET`  
**URL:** `{{baseUrl}}/file_processing/chunks?file_id={{fileId}}&page=1&limit=20`

Expected `200`: paginated chunks.

Backend caveat: when `file_id` is supplied, returned items are checked against file ownership, but the current list route does not scope results when `file_id` is omitted. Its `totalItems`/`totalPages` count all chunks even when `file_id` filters the returned items.

## E4. Beautify code

**Method:** `POST`  
**URL:** `{{baseUrl}}/file_processing/beautify`

Body:

```json
{
  "code": "const x={a:1,b:2};function f(){return x.a}"
}
```

Expected `200`:

```json
{
  "data": {
    "beautified": "const x = { a: 1, b: 2 };\\nfunction f() {\\n  return x.a;\\n}\\n"
  },
  "message": "SUCCESS"
}
```

## E5. Parse code

**Method:** `POST`  
**URL:** `{{baseUrl}}/file_processing/parse`

Body:

```json
{
  "code": "const answer = 42;"
}
```

Expected `200`:

```json
{
  "data": {
    "ast": {
      "type": "Program",
      "body": [
        {
          "type": "VariableDeclaration"
        }
      ],
      "sourceType": "module"
    }
  },
  "message": "SUCCESS"
}
```

Negative test: invalid code such as `const = ;` should return `500` in the current implementation if parser throws outside validation; a production fix should map this to `422`.

---

# F. Regex static analysis

## F1. List/static-run rules

**Method:** `GET`  
**URL:** `{{baseUrl}}/static_analysis/rules`

Expected `200`: object containing available regex rules with IDs, severity, and metadata.

## F2. Run static analysis

**Method:** `POST`  
**URL:** `{{baseUrl}}/static_analysis/run`

Body:

```json
{
  "file_id": 1,
  "scan_id": 1
}
```

Omit `rules` to run all 15 configured regex rules. An empty array (`"rules": []`) runs zero rules. To select a rule, use an existing ID such as `["REGEX-001"]`.

Expected `200`:

```json
{
  "data": {
    "scanId": 1,
    "fileId": 1,
    "rulesRun": 15,
    "findings": [
      {
        "id": 1,
        "projectId": 1,
        "scanId": 1,
        "fileId": 1,
        "ruleId": "REGEX-001",
        "title": "<rule title>",
        "description": "<rule description>",
        "type": "regex",
        "severity": "high",
        "status": "pending",
        "evidence": "<matched evidence>",
        "sourceLocation": {
          "start": 6,
          "end": 40,
          "line": 1,
          "column": 7
        },
        "lineNumber": 1,
        "columnNumber": 7,
        "reviewedBy": null,
        "reviewedAt": null,
        "createdAt": "...",
        "updatedAt": "..."
      }
    ]
  },
  "message": "SUCCESS"
}
```

Postman test:

```javascript
pm.test("Static analysis ran", function () {
  pm.response.to.have.status(200);
  const findings = pm.response.json().data.findings;
  if (findings.length) pm.environment.set("findingId", findings[0].id);
});
```

## F3. List static findings

**Method:** `GET`  
**URL:** `{{baseUrl}}/static_analysis/findings?project_id={{projectId}}&type=regex&severity=high&status=pending&page=1&limit=20`

Expected `200`: filtered paginated findings.

## F4. Get static finding

**Method:** `GET`  
**URL:** `{{baseUrl}}/static_analysis/findings/{{findingId}}`

Expected `200`: finding details.

## F5. Update static finding status

**Method:** `PATCH`  
**URL:** `{{baseUrl}}/static_analysis/findings/{{findingId}}/status`

Body:

```json
{
  "status": "confirmed"
}
```

Allowed values: `pending`, `confirmed`, `false_positive`, `investigation`.

Expected `200`: finding with updated `status`, `reviewedBy`, and `reviewedAt`.

---

# G. AST analysis

## G1. List AST rules

**Method:** `GET`  
**URL:** `{{baseUrl}}/ast_analysis/rules`

Expected `200`: object containing AST rules.

## G2. Run AST analysis

**Method:** `POST`  
**URL:** `{{baseUrl}}/ast_analysis/run`

Body:

```json
{
  "file_id": 1,
  "scan_id": 1
}
```

Omit `rules` to run all 12 configured AST rules. An empty array (`"rules": []`) runs zero rules.

Expected `200`:

```json
{
  "data": {
    "scanId": 1,
    "fileId": 1,
    "rulesRun": 12,
    "parseError": null,
    "findings": []
  },
  "message": "SUCCESS"
}
```

If code cannot be parsed, `findings` will be empty and `parseError` contains the parser message.

## G3. List AST findings

**Method:** `GET`  
**URL:** `{{baseUrl}}/ast_analysis/findings?project_id={{projectId}}&severity=medium&status=pending&page=1&limit=20`

Expected `200`: filtered paginated findings.

## G4. Get AST finding

**Method:** `GET`  
**URL:** `{{baseUrl}}/ast_analysis/findings/{{findingId}}`

Expected `200`: finding details.

## G5. Update AST finding status

**Method:** `PATCH`  
**URL:** `{{baseUrl}}/ast_analysis/findings/{{findingId}}/status`

Body:

```json
{
  "status": "investigation"
}
```

Expected `200`: updated finding.

---

# H. Dynamic Playwright analysis

Use a public, authorized test target.

## H1. Run dynamic analysis

**Method:** `POST`  
**URL:** `{{baseUrl}}/dynamic_analysis/run`

Body:

```json
{
  "scan_id": 1,
  "target_url": "https://example.com",
  "timeout": 30000
}
```

Expected `200`:

```json
{
  "data": {
    "result": {
      "id": 1,
      "scanId": 1,
      "projectId": 1,
      "targetUrl": "https://example.com/",
      "pageTitle": "Example Domain",
      "consoleErrors": [],
      "networkErrors": [],
      "cookies": [],
      "externalLinks": [],
      "forms": [],
      "hasInsecureCookies": false,
      "hasMixedContent": false,
      "createdAt": "...",
      "updatedAt": "..."
    },
    "findings": []
  },
  "message": "SUCCESS"
}
```

Postman test:

```javascript
pm.test("Dynamic analysis completed", function () {
  pm.response.to.have.status(200);
  pm.environment.set("dynamicResultId", pm.response.json().data.result.id);
});
```

Possible dynamic findings:

- `DYNAMIC-001` insecure cookies
- `DYNAMIC-002` mixed content
- `DYNAMIC-003` JavaScript console errors
- `DYNAMIC-004` HTTP network failures

## H2. Get dynamic result

**Method:** `GET`  
**URL:** `{{baseUrl}}/dynamic_analysis/result/{{dynamicResultId}}`

Expected `200`: complete browser result.

## H3. List dynamic results

**Method:** `GET`  
**URL:** `{{baseUrl}}/dynamic_analysis/results?project_id={{projectId}}&page=1&limit=20`

Expected `200`: paginated dynamic scan results.

---

# I. Central findings management

## I1. List all findings

**Method:** `GET`  
**URL:** `{{baseUrl}}/findings?project_id={{projectId}}&scan_id={{scanId}}&type=regex&severity=high&status=pending&page=1&limit=20`

All query parameters are optional:

- `project_id`
- `scan_id`
- `type`: `regex`, `ast`, `dynamic`, `llm`
- `severity`: `info`, `low`, `medium`, `high`, `critical`
- `status`: `pending`, `confirmed`, `false_positive`, `investigation`
- `page`
- `limit`

Expected `200`: findings include an additional `risk` object:

```json
{
  "data": {
    "items": [
      {
        "id": 1,
        "title": "<finding title>",
        "severity": "high",
        "status": "pending",
        "risk": {
          "score": 75,
          "risk": "high"
        }
      }
    ],
    "page": 1,
    "totalItems": 1,
    "totalPages": 1
  },
  "message": "SUCCESS"
}
```

Risk score mapping:

| Severity | Score | Risk |
|---|---:|---|
| info | 0 | informational |
| low | 25 | low |
| medium | 50 | medium |
| high | 75 | high |
| critical | 100 | high |

## I2. Get finding

**Method:** `GET`  
**URL:** `{{baseUrl}}/findings/{{findingId}}`

Expected `200`: finding details plus `risk`.

## I3. Update finding status

**Method:** `PATCH`  
**URL:** `{{baseUrl}}/findings/{{findingId}}/status`

Body:

```json
{
  "status": "confirmed"
}
```

Expected `200`: updated status and reviewer information.

## I4. Get finding summary

**Method:** `GET`  
**URL:** `{{baseUrl}}/findings/summary/{{projectId}}`

Expected `200`:

```json
{
  "data": {
    "projectId": 1,
    "bySeverity": {
      "high": 3,
      "medium": 5
    },
    "byStatus": {
      "pending": 8,
      "confirmed": 2
    }
  },
  "message": "SUCCESS"
}
```

---

# J. AI conversations and interpretation

Set `OPENROUTER_API_KEY` on the backend before testing AI routes. Choose the model with `OPENROUTER_MODEL`; pricing and free-tier availability depend on that model.

## J1. Create AI conversation

**Method:** `POST`  
**URL:** `{{baseUrl}}/ai/conversations`

Body:

```json
{
  "project_id": 1,
  "finding_id": 1,
  "title": "Secrets remediation"
}
```

Expected `200`:

```json
{
  "data": {
    "id": 1,
    "projectId": 1,
    "findingId": 1,
    "title": "Secrets remediation",
    "createdAt": "...",
    "updatedAt": "..."
  },
  "message": "SUCCESS"
}
```

Postman test:

```javascript
pm.test("Conversation created", function () {
  pm.response.to.have.status(200);
  pm.environment.set("conversationId", pm.response.json().data.id);
});
```

## J2. List AI conversations

**Method:** `GET`  
**URL:** `{{baseUrl}}/ai/conversations?project_id={{projectId}}&page=1&limit=20`

Expected `200`: paginated conversation metadata.

## J3. Get AI conversation

**Method:** `GET`  
**URL:** `{{baseUrl}}/ai/conversations/{{conversationId}}`

Expected `200`: conversation metadata plus ordered messages:

```json
{
  "data": {
    "id": 1,
    "projectId": 1,
    "findingId": 1,
    "title": "Secrets remediation",
    "messages": [
      {
        "id": 1,
        "conversationId": 1,
        "role": "user",
        "content": "How do I remediate this?",
        "createdAt": "..."
      },
      {
        "id": 2,
        "conversationId": 1,
        "role": "assistant",
        "content": "<LLM response>",
        "createdAt": "..."
      }
    ]
  },
  "message": "SUCCESS"
}
```

## J4. Add AI message

**Method:** `POST`  
**URL:** `{{baseUrl}}/ai/conversations/{{conversationId}}/messages`

Body:

```json
{
  "content": "What is the safest remediation sequence?",
  "use_finding_context": true
}
```

Expected `200`:

```json
{
  "data": {
    "conversationId": 1,
    "answer": "<LLM remediation answer>"
  },
  "message": "SUCCESS"
}
```

Both user and assistant messages are stored.

`use_finding_context` is accepted by the current validator, but the message service does not currently use this flag to change the prompt context.

## J5. Interpret finding

**Method:** `POST`  
**URL:** `{{baseUrl}}/ai/findings/interpret`

Body:

```json
{
  "finding_id": 1,
  "conversation_id": 1,
  "question": "Explain the root cause, exploit impact, and secure code remediation."
}
```

`conversation_id` is optional. If omitted, a conversation is created automatically.

Expected `200`:

```json
{
  "data": {
    "conversationId": 1,
    "findingId": 1,
    "answer": "<LLM interpretation and remediation>"
  },
  "message": "SUCCESS"
}
```

If `OPENROUTER_API_KEY` is missing, expected `422`, `OPENROUTER_API_KEY is not configured`.

---

# K. PDF report

## K1. Download project PDF report

**Method:** `GET`  
**URL:** `{{baseUrl}}/reports/projects/{{projectId}}/pdf`

In Postman, choose `Send and Download` or set the response type to `Save Response`.

Expected:

- Status `200`
- `Content-Type: application/pdf`
- `Content-Disposition: attachment; filename="jsrecon-project-<id>-report.pdf"`
- PDF containing project name, target, generated timestamp, severity summary, and findings

If no findings exist, the report contains `No findings recorded.`

---

# L. Background jobs

Redis and Bull must be running/configured.

## L1. Queue finding-summary job

**Method:** `POST`  
**URL:** `{{baseUrl}}/jobs`

Body:

```json
{
  "type": "finding-summary",
  "project_id": 1
}
```

Expected `200`:

```json
{
  "data": {
    "jobId": "1",
    "state": "waiting"
  },
  "message": "SUCCESS"
}
```

Postman test:

```javascript
pm.test("Job queued", function () {
  pm.response.to.have.status(200);
  pm.environment.set("jobId", pm.response.json().data.jobId);
});
```

## L2. Get job status

**Method:** `GET`  
**URL:** `{{baseUrl}}/jobs/{{jobId}}`

Expected `200`:

```json
{
  "data": {
    "id": "1",
    "name": "finding-summary",
    "state": "completed",
    "result": {
      "severity": [],
      "status": []
    },
    "failedReason": null
  },
  "message": "SUCCESS"
}
```

Possible states: `waiting`, `active`, `completed`, `failed`, `delayed`.

---

# M. Negative/security test matrix

Run these after the normal flow.

| Test | Request | Expected |
|---|---|---|
| Protected endpoint without token | Add no `Authorization` | `401`, not authorized |
| Invalid bearer token | `Bearer invalid` | `401` |
| Missing required body field | Example: project without `name` | `422` |
| Invalid email | Login/create user with `not-email` | `422` |
| Short password | Less than 8 characters | `422` |
| Invalid positive ID | `/project/0` or `/findings/-1` | `422` |
| Missing project | `/project/999999` | `404` |
| Wrong project owner | Access another owner’s project/file/finding | `422`, access denied |
| Private recon URL | `http://127.0.0.1`, `http://10.0.0.1` | `422` |
| Cloud metadata URL | `http://169.254.169.254` | `422` |
| Embedded credentials | URL containing `user:pass@` | `422` |
| Upload `.txt` | JS upload | Currently `500`, `Only .js files are allowed` |
| Upload wrong MIME | `.js` with wrong MIME | Currently `500`, `Invalid JavaScript file type` |
| Empty beautify code | `{"code":""}` | `422` |
| Invalid finding status | `status: "open"` | `422` |
| Invalid severity filter | Unknown enum | `422` |
| Invalid pagination | `page=0` or `limit=101` | `422` |
| AI key missing | AI interpretation with no key | `422` |
| PDF missing project | Unknown project ID | `404` |
| Unknown job ID | `/jobs/999999` | `404` |

## Backend automated test coverage

The current Vitest suite tests validators and selected service utilities (detection rules, URL validation, chunking/formatting, and finding risk classification). It does not exercise the registered HTTP routes end-to-end, authentication middleware, response envelopes, or database-backed CRUD flows. Use this guide for manual Postman/API integration testing; a passing `npm test` does not verify every endpoint above.

## Postman assertion template

Use for every successful JSON request:

```javascript
pm.test("Status is 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Success envelope is returned", function () {
  const body = pm.response.json();
  pm.expect(body.message).to.eql("SUCCESS");
  pm.expect(body).to.have.property("data");
});
```

Use for every validation failure:

```javascript
pm.test("Validation failure", function () {
  pm.response.to.have.status(422);
  const body = pm.response.json();
  pm.expect(body.success).to.eql(false);
  pm.expect(body.error).to.eql("Validation Error");
});
```

Use for missing resources:

```javascript
pm.test("Resource not found", function () {
  pm.response.to.have.status(404);
  pm.expect(pm.response.json().success).to.eql(false);
  pm.expect(pm.response.json().error).to.eql("Not Found");
});
```
