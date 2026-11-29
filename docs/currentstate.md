# Klempner — Current State

**Last updated:** 30 November 2026

## Phase

Release 0 — Discovery and technical validation. Repository bootstrap and
data-layer foundation (instructions.md §22).

## Branch and commit

- Branch: `main` (remote `origin`: github.com/ranababu1/Klempner)
- Latest verified commit: see `git log -1`.

## Implemented

- pnpm monorepo tooling: strict TypeScript 6.0, ESLint, Prettier, Vitest; CI.
- `services/api` (NestJS): validated startup config; `/health` liveness and
  `/health/ready` database readiness.
- Data layer (Prisma 7.10 + PostgreSQL 17): `tenant`, `app_user`,
  `user_identity`, `tenant_membership`, `audit_event`.
- Tenant isolation (ADR-0002): forced RLS on tenant-owned tables,
  non-owner app role, transaction-scoped context via `ScopedDatabase`.
- Domain services (no HTTP endpoints yet): `TenancyService`,
  `IdentityService`, `auditRepository`.

**Not implemented:** authentication (IdP not selected), HTTP APIs for
tenants/users, RBAC policy checks beyond membership role capture, and all
product features.

## In progress

- Nothing mid-change.

## Planned but unimplemented

- Everything else in plan.md §13 Release 1 (MVP).

## Build / test status

- Local (30 Nov 2026): format, lint, typecheck, build pass; unit 10/10;
  integration 22/22 against PostgreSQL 17.
- CI: see the latest GitHub Actions run for the most recent commit.

## Known bugs and technical debt

- RLS migration header comment names `ensure-app-login-role.ts`; the file is
  `.mts`. Left as is because the migration is applied (see development.md).
- `app_user` / `user_identity` are global tables without RLS; any user
  listing must go through tenant memberships. Revisit when user admin lands.
- Isolation tests cover only the entities that exist; §6.2 cases for
  conversations, knowledge chunks, leads, credentials, jobs and caches must
  be added with those features.

## Open decisions

- All items in plan.md §17 remain open.
- Managed identity provider (plan.md §7.2) — not selected. Blocks real
  authentication; `IdentityService` already models issuer + subject.
- Initial cloud target — not selected (AWS suggested as first reference).
- RBAC permission matrix for OWNER / ADMIN / MEMBER — not defined.

## Risks and blockers

- None blocking. Production database role provisioning (login roles,
  CREATEROLE for first migration) must be designed with infrastructure.

## Next steps

1.  Select the managed identity provider (ADR) and add authenticated
    request → `TenantContext` resolution in the API.
2.  Define RBAC roles/permissions and enforce them in services.
3.  Tenant/workspace HTTP API (create, list, members) with authorization
    and audit, plus API-level isolation tests.
4.  Begin plan.md §18 step 4: widget and conversation streaming spike.
