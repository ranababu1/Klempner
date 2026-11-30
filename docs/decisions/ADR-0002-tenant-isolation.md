# ADR-0002: Tenant isolation strategy

**Status:** Accepted (approved by project owner, 2026-11-30)
**Date:** 2026-11-30

## Context

Tenant isolation is release-blocking (instructions.md §6; plan.md §8.1).
Every tenant-owned record needs a tenant scope; requests, jobs, caches,
vector queries, object storage and webhooks must all carry validated tenant
context. PostgreSQL RLS is wanted as defence in depth, not as a replacement
for application authorization.

## Decision

1.  **Shared database, shared schema.** Every tenant-owned table has a
    non-null `tenant_id` column, a foreign key to `tenant`, and indexes that
    lead with `tenant_id`. Unique constraints are tenant-scoped
    (`UNIQUE (tenant_id, ...)`).
2.  **Tenant context is derived server-side.** For admin requests it is
    resolved from the authenticated internal user ID plus a verified
    `TenantMembership`. For widget requests it is resolved from the validated
    widget installation identifier and request origin against the tenant's
    domain allowlist. The installation identifier is public (it ships in the
    page snippet) and is never treated as a secret or as authorization on
    its own (clarified 2026-11-30 per plan.md v1.2 "Public demo and spend
    protection"). A client-supplied tenant ID is only ever a _hint_ that
    must match the resolved context.
3.  **A single `TenantContext` value** (tenant ID, actor, roles) is created
    once per request/job and passed explicitly to domain services and
    repositories. Repositories require it; there is no unscoped query path
    for tenant-owned tables in application code.
4.  **PostgreSQL RLS as defence in depth.** Each tenant-owned table has
    `ENABLE` + `FORCE ROW LEVEL SECURITY` and a policy
    `tenant_id = current_setting('app.tenant_id')::uuid`. Tenant-scoped work
    runs inside a transaction that first executes
    `SELECT set_config('app.tenant_id', $1, true)` (transaction-local, safe
    with connection pooling). An unset setting matches no rows.
5.  **Separate database roles.** Migrations run as the schema owner. The
    application connects as a non-owner role without `BYPASSRLS`. A narrowly
    scoped system role is used only for explicitly audited cross-tenant
    operations (e.g. scheduler fan-out that enumerates tenants).
6.  **Jobs, caches, storage.** Background job payloads carry `tenantId` and
    the worker re-establishes `TenantContext` (and RLS setting) before work.
    Tenant-specific cache keys are prefixed `t:{tenantId}:`. Object-storage
    keys are prefixed `tenants/{tenantId}/`. Vector queries filter on
    `tenant_id` and active index version, also covered by RLS.
7.  **Proof by tests.** The isolation tests listed in instructions.md §6.2
    must exist and pass, against a real PostgreSQL instance, before any
    customer-facing data feature is built.

## Alternatives considered

- **Schema per tenant** — stronger separation, but migrations and
  connection management scale poorly with many small tenants.
- **Database per tenant** — reserved for a possible enterprise isolation
  tier; incompatible with low-cost Starter tiers.
- **Application filtering only** — a single missed `WHERE` leaks data; RLS
  closes that gap.

## Consequences

- Every repository call needs a transaction wrapper that sets
  `app.tenant_id`; this must be built into the data-access layer, not
  left to callers.
- ORM choice (Prisma, "subject to validation") must support
  transaction-scoped `set_config` reliably with interactive transactions.
  This is the first item to validate in the data-layer spike.
- pgvector queries are subject to the same RLS policies.
