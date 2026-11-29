import { randomUUID } from 'node:crypto';
import pg from 'pg';
import { inject } from 'vitest';
import { createPrismaClient, type PrismaClient } from '../../src/database/prisma';
import { ScopedDatabase } from '../../src/database/scoped-database';
import { IdentityService } from '../../src/identity/identity.service';
import { TenancyService } from '../../src/tenancy/tenancy.service';
import type { TenantContext } from '../../src/tenancy/tenant-context';

export type Harness = {
  prisma: PrismaClient;
  db: ScopedDatabase;
  tenancy: TenancyService;
  identity: IdentityService;
  close(): Promise<void>;
};

/** Services wired to the RLS-enforced application role. */
export function createHarness(maxConnections = 5): Harness {
  const prisma = createPrismaClient({ connectionString: inject('databaseUrl'), maxConnections });
  const db = new ScopedDatabase(prisma);
  return {
    prisma,
    db,
    tenancy: new TenancyService(db),
    identity: new IdentityService(prisma),
    close: () => prisma.$disconnect(),
  };
}

/** Schema-owner client for catalog inspection. Never used for app behaviour. */
export async function ownerClient(): Promise<pg.Client> {
  const client = new pg.Client({ connectionString: inject('ownerDatabaseUrl') });
  await client.connect();
  return client;
}

export type TenantFixture = { owner: string; context: TenantContext };

/** Create a user and a tenant they own, through the real services. */
export async function createTenantFixture(harness: Harness, label: string): Promise<TenantFixture> {
  const suffix = randomUUID().slice(0, 8);
  const owner = await harness.identity.resolveUserId({
    issuer: 'https://idp.test',
    subject: `${label}-${suffix}`,
  });
  const context = await harness.tenancy.createTenant(owner, {
    slug: `${label}-${suffix}`,
    name: `Tenant ${label}`,
  });
  return { owner, context };
}
