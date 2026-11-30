import type { PrismaClient } from '../database/prisma';

export type ExternalIdentity = Readonly<{
  /** Identity-provider issuer, taken from an already verified token. */
  issuer: string;
  /** Identity-provider subject claim. */
  subject: string;
  email?: string;
  displayName?: string;
}>;

/**
 * Maps verified external identities to stable internal user IDs
 * (instructions.md §5.7). Authentication is not authorization: a user ID
 * grants nothing until TenancyService resolves a membership.
 */
export class IdentityService {
  constructor(private readonly prisma: PrismaClient) {}

  async resolveUserId(identity: ExternalIdentity): Promise<string> {
    const where = { issuer_subject: { issuer: identity.issuer, subject: identity.subject } };
    const existing = await this.prisma.userIdentity.findUnique({ where, select: { userId: true } });
    if (existing) return existing.userId;

    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { email: identity.email ?? null, displayName: identity.displayName ?? null },
        select: { id: true },
      });
      await tx.userIdentity.create({
        data: { userId: user.id, issuer: identity.issuer, subject: identity.subject },
        select: { id: true },
      });
      return user.id;
    });
  }
}
