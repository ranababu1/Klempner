# Klempner — Local Development

## Prerequisites

- Node.js 24 (`.nvmrc`)
- pnpm 12 (`corepack enable` picks up the version in `package.json`)
- Docker (for local PostgreSQL + pgvector and Redis)

## Setup

```bash
pnpm install
cp .env.example .env        # then edit values; never commit .env
docker compose up -d        # optional until the data layer lands
```

## Common commands (repository root)

| Command             | Purpose                               |
| ------------------- | ------------------------------------- |
| `pnpm format:check` | Prettier check (`pnpm format` to fix) |
| `pnpm lint`         | ESLint with type-aware strict rules   |
| `pnpm typecheck`    | `tsc --noEmit` in every package       |
| `pnpm test`         | Vitest in every package               |
| `pnpm build`        | Compile every package                 |

CI (`.github/workflows/ci.yml`) runs the same five checks; all must pass
before pushing (instructions.md §2, §3).

## Workspace layout

```text
services/api    NestJS modular-monolith API (health check only so far)
apps/           Admin web app and widget demo (not yet created)
packages/       Shared packages and widget SDK (not yet created)
docs/           Plan, instructions, changelog, current state, ADRs
```

## Running the API

```bash
pnpm --filter @klempner/api build
pnpm --filter @klempner/api start   # GET http://localhost:3000/health
```

Configuration is validated at startup (`services/api/src/config/env.ts`);
invalid values stop the process with the variable name, never its value.

## Dependency build scripts

pnpm blocks dependency install scripts by default. Approved exceptions live
under `allowBuilds` in `pnpm-workspace.yaml`; review any new entry before
approving it.
