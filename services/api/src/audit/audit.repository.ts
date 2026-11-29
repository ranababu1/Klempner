import type { Prisma } from '../database/prisma';
import type { ScopedTransaction } from '../database/scoped-database';
import type { TenantContext } from '../tenancy/tenant-context';

export type AuditEventInput = Readonly<{
  action: string;
  targetType?: string;
  targetId?: string;
  /** Must not contain secrets or unnecessary personal data. */
  metadata?: Prisma.InputJsonObject;
}>;

export type AuditEventRecord = Readonly<{
  id: string;
  tenantId: string;
  actorUserId: string | null;
  action: string;
  targetType: string | null;
  targetId: string | null;
  occurredAt: Date;
}>;

/** Append-only audit trail. Callers pass the transaction of the audited change. */
export const auditRepository = {
  async record(
    tx: ScopedTransaction,
    context: TenantContext,
    event: AuditEventInput,
  ): Promise<void> {
    await tx.auditEvent.create({
      data: {
        tenantId: context.tenantId,
        actorUserId: context.userId,
        action: event.action,
        targetType: event.targetType ?? null,
        targetId: event.targetId ?? null,
        ...(event.metadata ? { metadata: event.metadata } : {}),
      },
      select: { id: true },
    });
  },

  list(tx: ScopedTransaction, context: TenantContext, limit = 50): Promise<AuditEventRecord[]> {
    return tx.auditEvent.findMany({
      where: { tenantId: context.tenantId },
      orderBy: { occurredAt: 'desc' },
      take: limit,
      select: {
        id: true,
        tenantId: true,
        actorUserId: true,
        action: true,
        targetType: true,
        targetId: true,
        occurredAt: true,
      },
    });
  },
};
