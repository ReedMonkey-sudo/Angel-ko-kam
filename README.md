# JsRecon Backend

JsRecon — A Web-Based Hybrid Static and Dynamic JavaScript Security Analysis Platform with LLM-Assisted Interpretation.

Backend only. Built with **Bun + Express + TypeScript + PostgreSQL + Drizzle ORM + Redis + Bull + Playwright**.

---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) (for PostgreSQL + Redis)
- [Bun](https://bun.sh/) (runtime)

---

## 1. Start Infrastructure (Docker)

### PostgreSQL (jsrecon-db)

Create and start a PostgreSQL container:

```bash
docker run -d --name jsrecon-db \
  -e POSTGRES_DB=jsrecon \
  -e POSTGRES_USER=jsrecon \
  -e POSTGRES_PASSWORD=jsrecon \
  -p 5432:5432 \
  postgres:15-alpine
```

Verify it is running:

```bash
docker ps --filter name=jsrecon-db
```

Connect to it:

```bash
docker exec -it jsrecon-db psql -U jsrecon -d jsrecon
```

Inside psql, list tables:

```sql
\dt
\q
```

Manage the container:

```bash
docker stop jsrecon-db      # stop
docker start jsrecon-db     # start again
docker rm -f jsrecon-db     # remove (destroys data)
```

### Redis (jsrecon-redis)

Create and start a Redis container:

```bash
docker run -d --name jsrecon-redis -p 6379:6379 redis:7-alpine
```

Verify:

```bash
docker ps --filter name=jsrecon-redis
docker exec -it jsrecon-redis redis-cli ping
# Should return: PONG
```

Manage the container:

```bash
docker stop jsrecon-redis
docker start jsrecon-redis
docker rm -f jsrecon-redis
```

### Both at once (convenience)

```bash
docker run -d --name jsrecon-db \
  -e POSTGRES_DB=jsrecon \
  -e POSTGRES_USER=jsrecon \
  -e POSTGRES_PASSWORD=jsrecon \
  -p 5432:5432 postgres:15-alpine

docker run -d --name jsrecon-redis -p 6379:6379 redis:7-alpine
```

---

## 2. Configure Environment

Copy the example and fill in your values:

```bash
cp env.example .env
```

Edit `.env`. The minimum required values:

```env
DATABASE_URL=postgresql://jsrecon:jsrecon@localhost:5432/jsrecon
JWT_SECRET=change-me-to-a-strong-secret

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_USER=
REDIS_PASSWORD=
REDIS_TLS=false

FRONTEND_URL=http://localhost:5173
OPENROUTER_API_KEY=
OPENROUTER_MODEL=openai/gpt-4o-mini
```

- `REDIS_USER` / `REDIS_PASSWORD`: leave blank for the local Redis container (no auth). Fill them only if you configure Redis with a password.
- `OPENROUTER_API_KEY`: required for AI interpretation; create and store the key locally in `.env`.
- `OPENROUTER_MODEL`: OpenRouter model ID. Check OpenRouter's current model list and pricing; free models may have availability or rate limits.

---

## 3. Install Dependencies

```bash
cd /Users/ramyadav/Desktop/ang/Angel-ko-kam
bun install
```

---

## 4. Set Up the Database

Push the Drizzle schema to PostgreSQL:

```bash
bun run db:push
```

This creates all tables (`users`, `projects`, `scans`, `js_files`, `js_chunks`, `dynamic_scan_results`, `findings`, `ai_conversations`, `ai_messages`) and enum types.

Optional: regenerate migration files after schema changes:

```bash
bun run db:generate
```

Optional: seed the initial admin account:

```bash
bun run db:seed
```

---

## 5. Start the Backend

Development (watch mode, auto-restarts on file changes):

```bash
bun run dev
```

Production (compiled):

```bash
bun run build
bun start
```

The server runs on `http://localhost:9000`.

Verify it is up:

```bash
curl http://localhost:9000/
# => server is running
```

Swagger API docs:

```text
http://localhost:9000/api-docs
```

---

## 6. Common Workflow

```bash
# 1. Start infra (once)
docker start jsrecon-db
docker start jsrecon-redis

# 2. Start backend
bun run dev

# 3. Create initial user (first time only)
curl -X POST http://localhost:9000/api/user \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"ChangeMe123"}'

# 4. Login and get token
curl -X POST http://localhost:9000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"ChangeMe123"}'

# 5. Use the token on protected endpoints
curl http://localhost:9000/api/project \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

---

## 7. Run Tests

```bash
bun test
```

---

## 8. Scripts Reference

| Script | Purpose |
|---|---|
| `bun run dev` | Start server in watch mode |
| `bun run build` | Compile TypeScript to `dist/` |
| `bun start` | Run compiled server |
| `bun test` | Run Vitest test suite |
| `bun run db:push` | Push Drizzle schema to database |
| `bun run db:generate` | Generate migration files |
| `bun run db:seed` | Seed initial admin account |

---

## 9. Stopping Everything

```bash
# Stop the backend (Ctrl+C in its terminal)

# Stop infrastructure
docker stop jsrecon-db
docker stop jsrecon-redis
```

---

## 10. Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Bun |
| Framework | Express.js |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| Cache/Queue | Redis + Bull |
| Validation | Zod |
| Auth | JWT + bcrypt |
| Logging | Pino |
| API Docs | Swagger |
| Testing | Vitest |
| Browser Automation | Playwright |
| AST Parsing | Acorn |
| Beautification | Prettier |
| File Uploads | Multer |
| PDF Generation | (planned) |
| LLM | OpenAI (provider-independent service layer) |
