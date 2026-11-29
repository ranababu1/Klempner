import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { auditRepository } from '../audit/audit.repository';
import type { ScopedDatabase } from '../database/scoped-database';
import type { MembershipRole, TenantContext } from './tenant-context';

/** Raised for any tenant the user may not access, including unknown tenants. */
export class TenantAccessDeniedError extends Error {
  constructor() {
    super('Tenant access denied');
    this.name = 'TenantAccessDeniedError';
  }
}

export class TenantValidationError extends Error {
  constructor(readonly issues: readonly string[]) {
    super(`Invalid tenant input: ${issues.join('; ')}`);
    this.name = 'TenantValidationError';
  }
}

const createTenantSchema = z.object({
  slug: z
    .string()
    .min(3)
    .max(63)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'lowercase letters, digits and single hyphens'),
  name: z.string().trim().min(1).max(200),
});

export type CreateTenantInput = z.input<typeof createTenantSchema>;

export type TenantSummary = Readonly<{
  id: string;
  slug: string;
  name: string;
  role: MembershipRole;
}>;

export type MemberSummary = Readonly<{
  userId: string;
  role: MembershipRole;
}>;

export class TenancyService {
  constructor(private readonly db: ScopedDatabase) {}

  /**
   * Resolve a validated TenantContext for an authenticated user.
   * `requestedTenantId` is a client hint, honoured only when an active
   * membership exists. Unknown and forbidden tenants are indistinguishable.
   */
  async resolveContext(userId: string, requestedTenantId: string): Promise<TenantContext> {
    if (!z.uuid().safeParse(requestedTenantId).success) throw new TenantAccessDeniedError();
    const membership = await this.db.withUser(userId, (tx) =>
      tx.tenantMembership.findUnique({
        where: { tenantId_userId: { tenantId: requestedTenantId, userId } },
        select: { tenantId: true, userId: true, role: true, tenant: { select: { status: true } } },
      }),
    );
    if (membership?.tenant.status !== 'ACTIVE') throw new TenantAccessDeniedError();
    return Object.freeze({
      tenantId: membership.tenantId,
      userId: membership.userId,
      role: membership.role,
    });
  }

  /** Workspaces the user belongs to. */
  async listTenantsForUser(userId: string): Promise<TenantSummary[]> {
    const memberships = await this.db.withUser(userId, (tx) =>
      tx.tenantMembership.findMany({
        where: { userId },
        select: { role: true, tenant: { select: { id: true, slug: true, name: true } } },
        orderBy: { createdAt: 'asc' },
      }),
    );
    return memberships.map((m) => ({ ...m.tenant, role: m.role }));
  }

  /** Create a tenant with the creating user as OWNER, audited atomically. */
  async createTenant(ownerUserId: string, input: CreateTenantInput): Promise<TenantContext> {
    const parsed = createTenantSchema.safeParse(input);
    if (!parsed.success) {
      throw new TenantValidationError(
        parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`),
      );
    }
    // The new tenant's ID is the transaction context, so RLS permits
    // inserting the tenant row and its first records and nothing else.
    const context: TenantContext = Object.freeze({
      tenantId: randomUUID(),
      userId: ownerUserId,
      role: 'OWNER',
    });
    await this.db.withTenant(context, async (tx) => {
      await tx.tenant.create({
        data: { id: context.tenantId, slug: parsed.data.slug, name: parsed.data.name },
        select: { id: true },
      });
      await tx.tenantMembership.create({
        data: { tenantId: context.tenantId, userId: ownerUserId, role: 'OWNER' },
        select: { id: true },
      });
      await auditRepository.record(tx, context, {
        action: 'tenant.created',
        targetType: 'tenant',
        targetId: context.tenantId,
      });
    });
    return context;
  }

  listMembers(context: TenantContext): Promise<MemberSummary[]> {
    return this.db.withTenant(context, (tx) =>
      tx.tenantMembership.findMany({
        where: { tenantId: context.tenantId },
        select: { userId: true, role: true },
        orderBy: { createdAt: 'asc' },
      }),
    );
  }
}
