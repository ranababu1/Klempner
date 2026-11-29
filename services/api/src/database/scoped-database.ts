import { z } from 'zod';
import type { Prisma, PrismaClient } from './prisma';
import type { TenantContext } from '../tenancy/tenant-context';

/** A transaction whose session is bound to a tenant or user context. */
export type ScopedTransaction = Prisma.TransactionClient;

const uuid = z.uuid();

export class InvalidContextError extends Error {
  constructor(field: string) {
    super(`Invalid ${field}: expected a UUID`);
    this.name = 'InvalidContextError';
  }
}

function assertUuid(value: string, field: string): void {
  if (!uuid.safeParse(value).success) throw new InvalidContextError(field);
}

/**
 * The only supported path to tenant-owned data (ADR-0002).
 *
 * Each call opens a transaction and sets PostgreSQL session variables with
 * `set_config(..., true)` so they last only for that transaction. Row-level
 * security policies read these variables, so a pooled connection never
 * carries one tenant's context into another request.
 *
 * Repositories must still filter by tenant explicitly. RLS is the second
 * boundary, not the only one.
 */
export class ScopedDatabase {
  constructor(private readonly prisma: PrismaClient) {}

  /** Run `work` with access limited to the context's tenant. */
  async withTenant<T>(
    context: TenantContext,
    work: (tx: ScopedTransaction) => Promise<T>,
  ): Promise<T> {
    assertUuid(context.tenantId, 'tenantId');
    assertUuid(context.userId, 'userId');
    return this.prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT set_config('app.tenant_id', ${context.tenantId}, true), set_config('app.user_id', ${context.userId}, true)`;
      return work(tx);
    });
  }

  /**
   * Run `work` as an authenticated user with no tenant selected. RLS limits
   * tenant-owned reads to the user's own memberships and their tenants.
   */
  async withUser<T>(userId: string, work: (tx: ScopedTransaction) => Promise<T>): Promise<T> {
    assertUuid(userId, 'userId');
    return this.prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT set_config('app.user_id', ${userId}, true)`;
      return work(tx);
    });
  }
}
