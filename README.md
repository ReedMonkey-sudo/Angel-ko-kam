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

## Scripts

- `npm run dev` / `npm run dev:tsx` — watch mode
- `npm run build` — `tsc` + `tsc-alias`
- `npm start` — run compiled `dist/index.js`
- `npm test` — Vitest
- `npm run db:generate` / `db:push` / `db:pull` — Drizzle Kit
- `npm run db:seed` — clear and seed the initial account

## Next steps (not yet implemented)

Scan modules (`scans`, `findings`, `reports`), analysis `engines/`, and the
`services/ai` integration are not built yet. Redis/Bull config is present as
scaffolding for the future scan job queue.