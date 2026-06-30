# nextjs-fastapi-template

An opinionated, full-stack monorepo starter: a **Next.js** (App Router,
TypeScript) frontend and a **FastAPI** (Python 3.11, Pydantic v2) backend, wired
together with a typed API client, a single-origin dev proxy, linting, testing,
and CI on day one.

This is the architecture I reach for on new full-stack projects, distilled down
to an empty-but-runnable shell so the boring decisions are already made.

## Why this shape

- **Monorepo, two deployables.** `apps/web` and `services/api` version and ship
  together but stay independently buildable and testable.
- **Single origin in dev.** `next.config.mjs` rewrites `/api/*` to the FastAPI
  server, so there's no CORS to fight locally and the production split is one
  env var (`API_URL`).
- **Typed boundaries.** `src/lib/api.ts` is the only place that talks to the
  backend; it owns base-URL resolution, JSON encoding, and a structured
  `ApiError`. Pydantic models define the API contract on the server side.
- **Layered backend.** Thin routers delegate to a `services/` layer; ORM models
  live apart from request/response schemas. Easy to unit test, easy to grow.
- **Config as types.** `pydantic-settings` parses and validates environment at
  startup instead of scattering `os.getenv` calls.

## Layout

```
.
├── apps/
│   └── web/                  # Next.js App Router frontend
│       └── src/
│           ├── app/          # routes, layouts, server components
│           ├── components/   # presentational components (+ ui/ primitives)
│           ├── hooks/        # reusable client hooks
│           └── lib/          # api client and shared utilities
├── services/
│   └── api/                  # FastAPI backend
│       └── app/
│           ├── core/         # settings/config
│           ├── routers/      # HTTP endpoints (thin)
│           ├── services/     # business logic
│           └── models/       # persistence models
├── .github/workflows/ci.yml  # web + api pipelines
├── docker-compose.yml
└── Makefile
```

## Getting started

Prerequisites: Node 18.18+ and Python 3.11+.

```bash
# Install both workspaces
make install

# Terminal 1 — backend on :8000
make api

# Terminal 2 — frontend on :3000 (proxies /api to the backend)
make dev
```

Open http://localhost:3000 — the homepage server-fetches `/api/health` and
renders the backend status. Copy each `.env.example` to `.env` to override
defaults.

## Quality gates

```bash
make lint        # eslint + ruff
make typecheck   # tsc --noEmit + mypy
make test        # pytest
```

CI runs the same web and api checks on every push and pull request.

## License

MIT © Michael Gifford
