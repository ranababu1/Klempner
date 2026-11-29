# Klempner — Local Development

## Prerequisites

- Node.js 24 (`.nvmrc`)
- pnpm 12 (`corepack enable` picks up the version in `package.json`)
- Docker (local PostgreSQL 17 + pgvector and Redis)

## First-time setup

```bash
pnpm install
cp .env.example .env              # set real local passwords; never commit .env
docker compose up -d              # PostgreSQL + Redis on 127.0.0.1
pnpm generate                     # Prisma client (gitignored)
pnpm --filter @klempner/api db:migrate    # apply migrations as schema owner
pnpm --filter @klempner/api db:app-role   # create the RLS-bound app login role
```

`POSTGRES_PASSWORD` must match the password in `MIGRATION_DATABASE_URL`.
The password in `DATABASE_URL` is whatever you choose; `db:app-role` sets it.
If you change `POSTGRES_*` after the volume exists, PostgreSQL keeps the
old credentials until the `postgres-data` volume is recreated.

## Common commands (repository root)

| Command                 | Purpose                                         |
| ----------------------- | ----------------------------------------------- |
| `pnpm generate`         | Generate the Prisma client                      |
| `pnpm format:check`     | Prettier check (`pnpm format` to fix)           |
| `pnpm lint`             | ESLint with type-aware strict rules             |
| `pnpm typecheck`        | `tsc --noEmit` in every package                 |
| `pnpm test`             | Unit tests (no database needed)                 |
| `pnpm build`            | Compile every package                           |
| `pnpm test:integration` | Integration + tenant-isolation tests (needs DB) |

CI (`.github/workflows/ci.yml`) runs all of these, with a PostgreSQL service
container for the integration tests. All must pass before pushing
(instructions.md §2, §3).

## Database

Two connection identities (ADR-0002, ADR-0003):

- `MIGRATION_DATABASE_URL` — schema owner. Migrations and test setup only.
- `DATABASE_URL` — application login role, member of `klempner_app`,
  never SUPERUSER or BYPASSRLS. Row-level security applies to it.

Tenant-owned data is accessed only through `ScopedDatabase.withTenant` /
`withUser` (`services/api/src/database/scoped-database.ts`). New
tenant-owned tables need a hand-written RLS migration; the schema-guard test
(`test/integration/schema-guard.int.test.ts`) fails otherwise.

Schema changes: edit `prisma/schema.prisma`, then
`pnpm --filter @klempner/api db:migrate:dev --create-only --name <name>`,
review and extend the SQL (RLS, grants), then apply with `db:migrate:dev`.
Never edit a migration that has already been applied anywhere.

Integration tests recreate a separate `<POSTGRES_DB>_test` database on each
run; the development database is not touched.

The RLS migration's header comment refers to
`scripts/ensure-app-login-role.ts`; the script is actually `.mts` (the
applied migration is not edited to fix the comment).

## Running the API

```bash
pnpm --filter @klempner/api build
pnpm --filter @klempner/api start   # loads ../../.env if present
# GET http://localhost:3000/health        liveness
# GET http://localhost:3000/health/ready  database reachable
```

Configuration is validated at startup (`services/api/src/config/env.ts`);
invalid values stop the process with the variable name, never its value.

## Dependency build scripts

pnpm blocks dependency install scripts by default. Approved exceptions live
under `allowBuilds` in `pnpm-workspace.yaml` (`@swc/core`, `prisma`,
`@prisma/engines`); review any new entry before approving it.
