# Klempner — Changelog

Reverse chronological. Append new entries; do not rewrite history.

---

## 2026-11-30 — Baseline cleanup: plan.md v1.3, instructions.md v1.3

**Summary** (edits explicitly approved by the project owner)

- instructions.md: duplicate §5.5 fixed. "Lean initial deployment" is now
  §5.6 (§5.6.1 abuse/spend controls, §5.6.2 scale-out triggers); managed
  identity §5.6 → §5.7; AI gateway §5.7 → §5.8. Terraform rule replaced with
  "deployment definitions under `/infrastructure`".
- plan.md §7.2 and §19: AWS-as-reference-deployment and Terraform removed;
  hosting is a monthly VPS with Docker Compose; CI/CD deploys to the VPS.
- plan.md §18: reordered widget-first, consistent with the §13 launch
  track; customer discovery runs in parallel rather than as a gate.
- plan.md §4.1A: superseded "Configurable launcher, position, theme, logo,
  and welcome message" bullet removed (covered by the newer bullet).
- Section references updated in `currentstate.md` and
  `services/api/src/identity/identity.service.ts`.

**Affected modules:** `/docs`, one code comment.

**Validation:** Documentation review only.

---

## 2026-11-30 — Baselines updated to plan.md v1.2 and instructions.md v1.2

**Summary** (baseline edits made by the project owner; committed unchanged)

- First live deployment: iwebandseo.com, site-wide floating launcher and
  in-page chat panel; no separate demo page; one reusable widget package.
- Existing website hosting unchanged; Klempner backend on a separate
  monthly VPS (planning baseline 4 vCPU / 8 GB) with Docker Compose: API,
  worker, PostgreSQL/pgvector, Redis as separate containers; off-host,
  restore-tested backups. Single host, explicitly not high availability.
- Planning budget about ₹6,000–₹10,000/month.
- Public widget guardrails: per-IP/session/origin/tenant/global rate
  limits; 15 turns per anonymous conversation; 500 response tokens per
  turn; about ₹100/day soft AI alert and ₹3,000/month hard ceiling; global
  AI kill switch.
- New launch track A–D in plan.md §13; scale-out triggers documented.
- Suggested layout: `apps/widget-demo` removed, `apps/admin` added.
- ADR-0002 clarified: the widget installation identifier is public and
  never a secret or authorization on its own.

**Affected modules:** `/docs` only. No code changes were needed; the data
layer (PostgreSQL/pgvector, separate API process) is consistent with v1.2.

**Validation:** Documentation review only.

**References:** plan.md v1.2 §1, §4.1A, §5.3, §7.2, §13, §19;
instructions.md v1.2 §1, §5.5–§5.5.2, §13.2, §19, §22.

---

## 2026-11-30 — Release 0: Data layer and tenant isolation foundation

**Summary**

- ADR-0002 (tenant isolation) accepted by the project owner. ADR-0003
  records the Prisma validation and data-access pattern.
- Prisma 7.10.1 with `@prisma/adapter-pg`. Schema: `tenant`, `app_user`,
  `user_identity`, `tenant_membership`, `audit_event`.
- Migration `tenant_isolation_rls`: NOLOGIN group role `klempner_app`,
  explicit grants (audit trail SELECT/INSERT only), `ENABLE` + `FORCE` RLS
  on all tenant-owned tables, transaction-local context helpers.
- `ScopedDatabase.withTenant` / `withUser`: transaction-scoped
  `set_config` context; UUID validation before SQL.
- `TenancyService` (resolve context from membership, list tenants, create
  tenant with OWNER membership and audit event, list members),
  `IdentityService` (issuer + subject → stable internal user ID),
  append-only `auditRepository`.
- `GET /health/ready` readiness probe (database reachable; no error details
  in the response).
- `DATABASE_URL` now required at startup. `.env.example` documents the two
  connection identities.
- `scripts/ensure-app-login-role.mts` provisions the app login role for
  local development and tests.
- Integration test suite with per-run `<db>_test` database; CI gains a
  PostgreSQL 17 + pgvector service container, an explicit `pnpm generate`
  step and `pnpm test:integration`.
- `prisma` and `@prisma/engines` install scripts approved (`allowBuilds`).

**Affected modules:** `services/api` (config, database, tenancy, identity,
audit, health), `.github/workflows/ci.yml`, `.env.example`, `/docs`

**Validation:** format, lint, typecheck, build pass. Unit tests 10/10.
Integration tests 22/22 against local PostgreSQL 17 (tenant isolation per
instructions.md §6.2 where applicable today: conversations, knowledge,
leads, credentials, jobs and caches do not exist yet). Manual RLS mutation
check: disabling RLS on `tenant_membership` exposed 2 rows to the app role
with no context, versus 0 with RLS on. Built API served `/health` and
`/health/ready` against the dev database as the app role.

**References:** ADR-0002, ADR-0003; instructions.md §6, §14; plan.md §8.

---

## 2026-11-30 — Release 0: Workspace tooling, CI and API skeleton

**Summary**

- pnpm workspace (`apps/*`, `packages/*`, `services/*`) with strict shared
  `tsconfig.base.json`, ESLint (`typescript-eslint` strict type-checked),
  Prettier, Vitest, `.editorconfig`, `.gitattributes` (LF), `.nvmrc`.
- TypeScript pinned to 6.0.x: TypeScript 7 is outside `typescript-eslint`'s
  supported range (`<6.1`).
- `services/api`: NestJS 12 skeleton with startup config validation (zod;
  errors never echo values) and a `GET /health` liveness endpoint.
- `docker-compose.yml` for local PostgreSQL 17 + pgvector and Redis 7.4,
  bound to 127.0.0.1; `.env.example` with placeholders only.
- GitHub Actions CI: frozen install, format check, lint, typecheck, test,
  build.
- ADR-0001 (monorepo and tooling, accepted) and ADR-0002 (tenant isolation,
  proposed). `docs/development.md` onboarding guide.
- `@swc/core` install script approved in `pnpm-workspace.yaml`
  (`allowBuilds`); needed by `unplugin-swc` for decorator metadata in tests.

**Affected modules:** repository root, `services/api`, `.github`, `/docs`

**Validation:** `pnpm format:check`, `pnpm lint`, `pnpm typecheck`,
`pnpm test` (2 files, 7 tests passed), `pnpm build` all pass locally.
Built API started and `GET /health` returned `{"status":"ok"}`.
`docker compose config` validates; containers not started (Docker daemon
not running). CI has not yet run on GitHub.

**References:** instructions.md §2–§4, §17, §18, §22; ADR-0001, ADR-0002.

---

## 2026-11-30 — Release 0: Repository bootstrap begins

**Summary**

- Added `/docs/changelog.md` and `/docs/currentstate.md` as required by
  `instructions.md` §1.
- Committed the approved baselines `plan.md` (v1.1) and
  `instructions.md` (v1.1) unchanged.

**Affected modules:** `/docs`

**Validation:** Documentation only; no build exists yet.

**References:** instructions.md §1, §22.
