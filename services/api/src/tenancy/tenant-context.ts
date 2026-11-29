import type { MembershipRole } from '../generated/prisma/enums';

export type { MembershipRole };

/**
 * Validated tenant context for one request or job (ADR-0002).
 * Created by TenancyService from a verified membership (or by tenant
 * creation); never built from client-supplied values alone.
 */
export type TenantContext = Readonly<{
  tenantId: string;
  userId: string;
  role: MembershipRole;
}>;
