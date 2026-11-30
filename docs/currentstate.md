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
- Initial hosting (plan.md v1.2): monthly VPS + Docker Compose. VPS
  provider, region and backup target — not selected (compare current
  pricing first, instructions.md §22). Needs a deployment-topology ADR.
- RBAC permission matrix for OWNER / ADMIN / MEMBER — not defined.

## Risks and blockers

- iwebandseo.com website repository/hosting not yet inspected; required
  before adding the widget loader (instructions.md §5.5, §22). Access needed.
- Production database role provisioning (login roles, CREATEROLE for the
  first migration) must be designed with the VPS deployment.
- `docker-compose.yml` is development-only; production needs a separate
  compose definition (pinned images, restart policies, backups, TLS).

## Next steps (launch Track A, plan.md v1.2 §13)

1.  Reusable widget package (`packages/widget`): async loader, floating
    launcher, in-page panel, Shadow DOM isolation, accessibility, failure
    states that never break the host page.
2.  Public widget API: installation identifier + origin allowlist →
    tenant, short-lived visitor sessions, rate limits, turn/token caps,
    spend metering, global kill switch.
3.  Inspect the iwebandseo.com site and pick the shared template for the
    loader.
4.  Select the managed identity provider (ADR) for the admin app; RBAC.
5.  Knowledge ingestion of approved iwebandseo.com content; grounded
    answers via the multi-provider LLM gateway.
6.  Production Docker Compose + VPS provisioning (deployment ADR), off-host
    backups with a tested restore.
