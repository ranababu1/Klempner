# ADR-0003: ORM, migrations, and tenant-scoped data access

**Status:** Accepted
**Date:** 2026-11-30

## Context

plan.md §7.2 lists Prisma as the ORM "subject to validation". ADR-0002
requires transaction-scoped `set_config` so PostgreSQL row-level security
can enforce tenant isolation safely with connection pooling. That was the
first thing to validate.

## Decision

- **Prisma ORM 7.10** (`prisma-client` generator, CommonJS output to
  `services/api/src/generated/prisma`, not committed) with the
  `@prisma/adapter-pg` driver adapter over `pg`.
  The npm `latest` tag pointed at an 8.0 release candidate at the time, so
  the stable 7.10.1 is pinned exactly.
- **Migrations** are Prisma SQL migrations. Prisma does not model RLS, so
  roles, grants, helper functions and policies are written by hand in
  migration SQL. Applied migrations are never edited.
- **Two connection identities.** `MIGRATION_DATABASE_URL` (schema owner)
  for migrations only; `DATABASE_URL` (login role in the NOLOGIN group role
  `klempner_app`, no SUPERUSER/BYPASSRLS) for the application.
- **`ScopedDatabase`** (`withTenant`, `withUser`) is the only path to
  tenant-owned data. It opens an interactive transaction, sets
  `app.tenant_id` / `app.user_id` with `set_config(..., true)`, and runs the
  caller's work on that transaction. Callers still filter by `tenantId`.
- Policies use `NULLIF(current_setting(..., true), '')::uuid`, because a
  pooled connection reports an empty string, not NULL, after a
  transaction-local setting ends.

## Validation performed

Integration tests against PostgreSQL 17 (`test/integration`) show that:
cross-tenant reads, inserts, updates, deletes and tenant moves are denied;
queries without context return no tenant-owned rows; a single pooled
connection does not retain context after a transaction; 24 concurrent
transactions alternating between tenants see only their own rows; the audit
trail is append-only for the app role. A manual mutation check confirmed
that disabling RLS on `tenant_membership` exposes rows to the app role (0 →
2), so the tests depend on RLS and not only on grants.

## Alternatives considered

- **Drizzle / Kysely** — thinner and SQL-closer; reasonable, but Prisma
  passed the RLS validation and is the planned baseline.
- **Prisma client extensions that wrap every query in a transaction** —
  hides the transaction boundary and makes multi-statement work harder to
  reason about; rejected in favour of an explicit `withTenant` callback.

## Consequences

- Every tenant-scoped operation is one transaction. Long-running work must
  not hold a scoped transaction open (e.g. around LLM or HTTP calls).
- Each new tenant-owned table needs a hand-written RLS migration; the
  schema-guard test fails if one is missing.
- `prisma generate` must run before typecheck, lint and build (explicit
  `pnpm generate` step; `build`/`typecheck` scripts chain it).
- The migration role needs CREATEROLE the first time the RLS migration runs
  (it creates `klempner_app` if absent).
