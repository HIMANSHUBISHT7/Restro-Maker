# Restro-Maker

> **How this was made:** the code in this repository was generated with Replit Agent.

A TypeScript monorepo (pnpm workspaces) containing a marketing website and an API skeleton.

## Structure
| Path | What it is |
|---|---|
| `artifacts/agency-site` | Single-page agency website: navbar, hero, featured work, process, pricing, contact and footer sections. React, Vite, Tailwind CSS, Framer Motion, wouter routing |
| `artifacts/api-server` | Express 5 API. Currently a skeleton with a `/api/healthz` route and logger setup |
| `artifacts/mockup-sandbox` | Sandbox for previewing UI components (shadcn-style component library) |
| `lib/api-spec` | OpenAPI specification |
| `lib/api-zod` | Zod schemas generated from the spec |
| `lib/api-client-react` | React API client generated from the spec |
| `lib/db` | PostgreSQL schema with Drizzle ORM |

![Site preview](screenshots/agency-full.jpg)

## Run locally
Requires Node.js and [pnpm](https://pnpm.io). The workspace settings only keep Linux x64 build tools (a Replit default), so install and build on Linux or in a Linux Docker container.
```bash
pnpm install
pnpm run typecheck
pnpm --filter @workspace/api-server run dev   # API on port 5000; needs DATABASE_URL (PostgreSQL)
```

## Status
Work in progress: the site front end is the most complete part; the API and database layer are scaffolding for future features.
