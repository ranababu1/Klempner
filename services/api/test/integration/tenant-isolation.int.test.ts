import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { auditRepository } from '../../src/audit/audit.repository';
import { InvalidContextError } from '../../src/database/scoped-database';
import { TenantAccessDeniedError, TenantValidationError } from '../../src/tenancy/tenancy.service';
import type { TenantContext } from '../../src/tenancy/tenant-context';
import { createHarness, createTenantFixture, type Harness, type TenantFixture } from './helpers';

// instructions.md §6.2 and plan.md §14 "Tenant and security": Tenant A must
// not reach Tenant B's data through application code or through RLS gaps.

let harness: Harness;
let a: TenantFixture;
let b: TenantFixture;

beforeAll(async () => {
  harness = createHarness();
  a = await createTenantFixture(harness, 'alpha');
  b = await createTenantFixture(harness, 'beta');
});

afterAll(async () => {
  await harness.close();
});

type IdRow = { tenant_id: string };

describe('application-layer isolation', () => {
  it('lists only the context tenant members', async () => {
    expect(await harness.tenancy.listMembers(a.context)).toEqual([
      { userId: a.owner, role: 'OWNER' },
    ]);
    expect(await harness.tenancy.listMembers(b.context)).toEqual([
      { userId: b.owner, role: 'OWNER' },
    ]);
  });

  it('lists only the tenants a user belongs to', async () => {
    const tenants = await harness.tenancy.listTenantsForUser(a.owner);
    expect(tenants.map((t) => t.id)).toEqual([a.context.tenantId]);
  });

  it('records a tenant.created audit event visible only in that tenant', async () => {
    const eventsA = await harness.db.withTenant(a.context, (tx) =>
      auditRepository.list(tx, a.context),
    );
    expect(eventsA).toHaveLength(1);
    expect(eventsA[0]).toMatchObject({
      tenantId: a.context.tenantId,
      actorUserId: a.owner,
      action: 'tenant.created',
    });
  });
});

describe('tenant context resolution', () => {
  it('resolves a context from a verified membership', async () => {
    await expect(harness.tenancy.resolveContext(a.owner, a.context.tenantId)).resolves.toEqual({
      tenantId: a.context.tenantId,
      userId: a.owner,
      role: 'OWNER',
    });
  });

  it('denies a tenant the user is not a member of', async () => {
    await expect(harness.tenancy.resolveContext(a.owner, b.context.tenantId)).rejects.toThrow(
      TenantAccessDeniedError,
    );
  });

  it('denies unknown and malformed tenant IDs identically', async () => {
    await expect(harness.tenancy.resolveContext(a.owner, randomUUID())).rejects.toThrow(
      TenantAccessDeniedError,
    );
    await expect(harness.tenancy.resolveContext(a.owner, 'not-a-uuid')).rejects.toThrow(
      TenantAccessDeniedError,
    );
  });

  it('rejects malformed context values before they reach SQL', async () => {
    const bad: TenantContext = { tenantId: "x' OR '1'='1", userId: a.owner, role: 'OWNER' };
    await expect(harness.db.withTenant(bad, () => Promise.resolve())).rejects.toThrow(
      InvalidContextError,
    );
  });

  it('validates tenant creation input', async () => {
    await expect(
      harness.tenancy.createTenant(a.owner, { slug: 'Bad Slug!', name: '' }),
    ).rejects.toThrow(TenantValidationError);
  });
});

describe('row-level security (defence in depth)', () => {
  it('scopes unfiltered queries to the context tenant', async () => {
    const rows = await harness.db.withTenant(
      a.context,
      (tx) => tx.$queryRaw<IdRow[]>`SELECT tenant_id::text FROM tenant_membership`,
    );
    expect(rows.map((r) => r.tenant_id)).toEqual([a.context.tenantId]);

    const audit = await harness.db.withTenant(
      a.context,
      (tx) => tx.$queryRaw<IdRow[]>`SELECT tenant_id::text FROM audit_event`,
    );
    expect(new Set(audit.map((r) => r.tenant_id))).toEqual(new Set([a.context.tenantId]));
  });

  it('returns no tenant-owned rows without a context', async () => {
    const [tenants, memberships, audits] = await Promise.all([
      harness.prisma.$queryRaw<unknown[]>`SELECT 1 FROM tenant`,
      harness.prisma.$queryRaw<unknown[]>`SELECT 1 FROM tenant_membership`,
      harness.prisma.$queryRaw<unknown[]>`SELECT 1 FROM audit_event`,
    ]);
    expect([tenants.length, memberships.length, audits.length]).toEqual([0, 0, 0]);
  });

  it('rejects inserts into another tenant', async () => {
    await expect(
      harness.db.withTenant(a.context, (tx) =>
        tx.tenantMembership.create({
          data: { tenantId: b.context.tenantId, userId: a.owner, role: 'ADMIN' },
          select: { id: true },
        }),
      ),
    ).rejects.toThrow(/row-level security/i);

    await expect(
      harness.db.withTenant(a.context, (tx) =>
        auditRepository.record(tx, { ...a.context, tenantId: b.context.tenantId }, { action: 'x' }),
      ),
    ).rejects.toThrow();
  });

  it('cannot update or delete another tenant rows', async () => {
    const result = await harness.db.withTenant(a.context, async (tx) => {
      const updated =
        await tx.$executeRaw`UPDATE tenant_membership SET role = 'MEMBER' WHERE tenant_id = ${b.context.tenantId}::uuid`;
      const deleted =
        await tx.$executeRaw`DELETE FROM tenant WHERE id = ${b.context.tenantId}::uuid`;
      return { updated, deleted };
    });
    expect(result).toEqual({ updated: 0, deleted: 0 });
    expect(await harness.tenancy.listMembers(b.context)).toEqual([
      { userId: b.owner, role: 'OWNER' },
    ]);
  });

  it('cannot move a row into another tenant', async () => {
    await expect(
      harness.db.withTenant(
        a.context,
        (tx) =>
          tx.$executeRaw`UPDATE tenant_membership SET tenant_id = ${b.context.tenantId}::uuid WHERE tenant_id = ${a.context.tenantId}::uuid`,
      ),
    ).rejects.toThrow(/row-level security/i);
  });

  it('keeps the audit trail append-only for the application role', async () => {
    await expect(
      harness.db.withTenant(a.context, (tx) => tx.$executeRaw`UPDATE audit_event SET action = 'x'`),
    ).rejects.toThrow(/permission denied/i);
    await expect(
      harness.db.withTenant(a.context, (tx) => tx.$executeRaw`DELETE FROM audit_event`),
    ).rejects.toThrow(/permission denied/i);
  });

  it('does not let a user-only context read other users memberships', async () => {
    const rows = await harness.db.withUser(
      a.owner,
      (tx) => tx.$queryRaw<IdRow[]>`SELECT tenant_id::text FROM tenant_membership`,
    );
    expect(rows.map((r) => r.tenant_id)).toEqual([a.context.tenantId]);
  });
});

describe('connection pooling', () => {
  it('does not leak tenant context to the next use of a pooled connection', async () => {
    const single = createHarness(1);
    try {
      await single.db.withTenant(a.context, (tx) => tx.$queryRaw`SELECT 1`);
      const after = await single.prisma.$queryRaw<
        { tenant: string | null }[]
      >`SELECT current_setting('app.tenant_id', true) AS tenant`;
      expect(after[0]?.tenant ?? '').toBe('');
      const leaked = await single.prisma.$queryRaw<unknown[]>`SELECT 1 FROM tenant_membership`;
      expect(leaked).toHaveLength(0);
    } finally {
      await single.close();
    }
  });

  it('keeps concurrent transactions for different tenants separate', async () => {
    const fixtures = [a, b];
    const results = await Promise.all(
      Array.from({ length: 24 }, (_, i) => {
        const f = fixtures[i % 2] as TenantFixture;
        return harness.db
          .withTenant(
            f.context,
            (tx) => tx.$queryRaw<IdRow[]>`SELECT tenant_id::text FROM tenant_membership`,
          )
          .then((rows) => ({ expected: f.context.tenantId, seen: rows.map((r) => r.tenant_id) }));
      }),
    );
    for (const { expected, seen } of results) expect(seen).toEqual([expected]);
  });
});
