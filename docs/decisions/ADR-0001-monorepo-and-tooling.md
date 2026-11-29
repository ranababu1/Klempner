# ADR-0001: Monorepo, package manager, and baseline tooling

**Status:** Accepted
**Date:** 2026-11-30

## Context

plan.md §7.2 fixes a TypeScript-first modular monolith: Next.js admin app,
React/Vite widget, NestJS API, shared packages. instructions.md §22 requires
selecting a package manager and workspace strategy and establishing
formatting, linting, type-checking, test and CI gates before substantial
implementation. §2 and §18 discourage unnecessary dependencies.

## Decision

-   Single Git repository using **pnpm workspaces** (`apps/*`, `packages/*`,
    `services/*`). Lockfile `pnpm-lock.yaml` committed.
-   No additional build orchestrator (Turborepo/Nx) for now; root scripts use
    `pnpm -r`. Revisit when build times justify caching.
-   **TypeScript** with a shared strict `tsconfig.base.json`
    (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
    `noImplicitOverride`).
-   **ESLint** (flat config, `typescript-eslint`) and **Prettier**.
-   **Vitest** for unit/integration tests across packages.
-   **GitHub Actions** CI running install (frozen lockfile), format check,
    lint, typecheck, test and build.
-   Node version pinned via `.nvmrc` and `engines`.
-   Local infrastructure (PostgreSQL + pgvector, Redis) via
    `docker-compose.yml`; development only.

## Alternatives considered

-   **npm/yarn workspaces** — workable; pnpm chosen for strict dependency
    isolation (no phantom dependencies) and disk efficiency.
-   **Turborepo/Nx** — useful caching, but an extra dependency with no need
    at current size.
-   **Jest** — NestJS default; Vitest chosen for one runner across the API,
    widget (Vite) and shared packages. NestJS DI requires decorator metadata,
    so the API compiles tests with SWC (`unplugin-swc`).

## Consequences

-   Contributors need pnpm (via Corepack or global install).
-   One test runner and lint config across the repository.
-   Adding Turborepo later is non-breaking.
