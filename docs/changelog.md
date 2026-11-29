# Klempner — Changelog

Reverse chronological. Append new entries; do not rewrite history.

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
