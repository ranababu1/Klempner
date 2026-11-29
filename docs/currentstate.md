# Klempner — Current State

**Last updated:** 30 November 2026

## Phase

Release 0 — Discovery and technical validation. Repository bootstrap in
progress (instructions.md §22).

## Branch and commit

- Branch: `main` (remote `origin`: github.com/ranababu1/Klempner)
- Latest verified commit: see `git log -1`.

## Implemented

- pnpm monorepo tooling: strict TypeScript 6.0, ESLint, Prettier, Vitest.
- `services/api`: NestJS skeleton, validated startup config, `GET /health`
  liveness endpoint. **No product features exist yet.**
- Local infrastructure definition (`docker-compose.yml`): PostgreSQL 17 +
  pgvector, Redis 7.4. Defined only; not yet used by any code.
- CI workflow definition (`.github/workflows/ci.yml`).

## In progress

- Nothing mid-change.

## Planned but unimplemented

- Everything in plan.md §13 Release 1 (MVP), including the data layer,
  tenancy, auth, widget, admin app, knowledge, conversation, qualification,
  routing, consent, calendar, email, HubSpot, analytics.

## Build / test status

- Local (30 Nov 2026): format, lint, typecheck, test (7/7), build — all pass.
- CI: first run pending on GitHub; not yet verified.

## Known bugs and technical debt

- Health endpoint is liveness only; readiness checks to follow with DB/Redis.

## Open decisions

- All items in plan.md §17 remain open.
- ADR-0002 tenant isolation strategy — **Proposed**, needs review.
- Managed identity provider (plan.md §7.2) — not selected.
- Initial cloud target — not selected (AWS suggested as first reference).
- Prisma as ORM — "subject to validation"; must prove transaction-scoped
  `set_config` for RLS (ADR-0002).

## Risks and blockers

- Docker daemon not running on the development machine; database-backed
  integration and tenant-isolation tests cannot run locally until it is.

## Next steps

1.  Confirm CI passes on GitHub.
2.  Review/accept ADR-0002.
3.  Data-layer spike: Prisma + PostgreSQL RLS with transaction-scoped
    tenant context; `Tenant`, `User`, `TenantMembership` schema and
    migrations.
4.  Tenant isolation tests (instructions.md §6.2) against real PostgreSQL,
    including in CI via a service container.
