# JsRecon API

Backend foundation for JsRecon, a web-based JavaScript security analysis platform.

This codebase was cleaned up from the Event Khumbaya backend. It now contains only
the single-user authentication foundation plus shared infrastructure (database,
validation, error handling, logging, Redis/Bull queue scaffolding).

## Base URL and interactive API docs

```text
http://localhost:9000/api
```

- Swagger UI: `http://localhost:9000/api-docs`
- OpenAPI JSON: `http://localhost:9000/api-docs.json`

## Authentication

JsRecon has a single account and no roles. Protected endpoints require:

```http
Authorization: Bearer <JWT>
```

1. If no account exists, create the initial one with `POST /api/user`.
2. Log in with `POST /api/user/login`.
3. Read the returned `data.token` and send it as a bearer token.

JWTs expire after 7 days. There is no refresh-token or logout endpoint.

## Standard responses

Success returns HTTP 200 with `{ "data": {}, "message": "SUCCESS" }`. Errors return
`{ "success": false, "error": "...", "message": "..." }` with 401 (unauthenticated),
404 (missing record), or 422 (invalid input).

## Endpoint summary

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/user` | Public (first user only) | Create the initial account |
| POST | `/api/user/login` | Public | Log in |
| GET | `/api/user?page=&limit=` | Bearer | List accounts |
| GET | `/api/user/{id}` | Bearer | Get an account |
| PATCH | `/api/user/{id}` | Bearer | Update email/password |
| DELETE | `/api/user/{id}` | Bearer | Delete an account |
| GET | `/api/findings?project_id=&...` | Bearer | List and filter findings with risk classification |
| GET | `/api/findings/{id}` | Bearer | Get a finding |
| PATCH | `/api/findings/{id}/status` | Bearer | Update finding review status |
| GET | `/api/findings/summary/{projectId}` | Bearer | Summarize finding severity and status |
| POST | `/api/ai/conversations` | Bearer | Create an AI conversation |
| GET | `/api/ai/conversations?project_id=` | Bearer | List project conversations |
| POST | `/api/ai/findings/interpret` | Bearer | Interpret a finding and persist the conversation |
| POST | `/api/ai/conversations/{id}/messages` | Bearer | Continue an AI conversation |
| GET | `/api/reports/projects/{projectId}/pdf` | Bearer | Download a project PDF report |
| POST | `/api/jobs` | Bearer | Queue a finding-summary background job |
| GET | `/api/jobs/{id}` | Bearer | Read background job status |

## Scripts

- `npm run dev` / `npm run dev:tsx` — watch mode
- `npm run build` — `tsc` + `tsc-alias`
- `npm start` — run compiled `dist/index.js`
- `npm test` — Vitest
- `npm run db:generate` / `db:push` / `db:pull` — Drizzle Kit
- `npm run db:seed` — clear and seed the initial account

## Analysis features

The API now includes reconnaissance, static regex analysis, AST analysis,
Playwright dynamic analysis, finding review and risk classification, LLM
interpretation/remediation, persistent AI conversations, Bull background jobs,
and PDF reports. Set `OPENAI_API_KEY` to enable LLM endpoints; configure Redis
through the existing `REDIS_*` environment variables for background jobs.