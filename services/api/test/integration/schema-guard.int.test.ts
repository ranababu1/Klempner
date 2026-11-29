import type pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { inject } from 'vitest';
import { ownerClient } from './helpers';

// Guards that keep ADR-0002 true as the schema grows. A new table must
// either be tenant-owned with forced RLS, or be added to GLOBAL_TABLES with
// a documented reason.
const GLOBAL_TABLES = new Set([
  'app_user', // internal user identity, shared across tenants
  'user_identity', // external identity mapping
]);
const INTERNAL_TABLES = new Set(['_prisma_migrations']);

let owner: pg.Client;
let appRole: string;

beforeAll(async () => {
  owner = await ownerClient();
  appRole = decodeURIComponent(new URL(inject('databaseUrl')).username);
});

afterAll(async () => {
  await owner.end();
});

type TableRow = { name: string; rls: boolean; forced: boolean; has_tenant_id: boolean };

async function publicTables(): Promise<TableRow[]> {
  const { rows } = await owner.query<TableRow>(`
    SELECT c.relname AS name, c.relrowsecurity AS rls, c.relforcerowsecurity AS forced,
           EXISTS (SELECT 1 FROM pg_attribute a
                   WHERE a.attrelid = c.oid AND a.attname = 'tenant_id' AND NOT a.attisdropped)
             AS has_tenant_id
    FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p')`);
  return rows;
}

describe('schema guards', () => {
  it('application role is neither superuser nor BYPASSRLS, and is not the table owner', async () => {
    const { rows } = await owner.query<{ rolsuper: boolean; rolbypassrls: boolean }>(
      'SELECT rolsuper, rolbypassrls FROM pg_roles WHERE rolname = $1',
      [appRole],
    );
    expect(rows).toEqual([{ rolsuper: false, rolbypassrls: false }]);

    const owners = await owner.query<{ owner: string }>(
      `SELECT DISTINCT tableowner AS owner FROM pg_tables WHERE schemaname = 'public'`,
    );
    expect(owners.rows.map((r) => r.owner)).not.toContain(appRole);
  });

  it('every tenant-owned table has RLS enabled and forced', async () => {
    const tables = await publicTables();
    const tenantOwned = tables.filter((t) => t.has_tenant_id || t.name === 'tenant');
    expect(tenantOwned.map((t) => t.name).sort()).toEqual(
      ['audit_event', 'tenant', 'tenant_membership'].sort(),
    );
    for (const table of tenantOwned) {
      expect({ table: table.name, rls: table.rls, forced: table.forced }).toEqual({
        table: table.name,
        rls: true,
        forced: true,
      });
    }
  });

  it('every other table is an explicitly reviewed global or internal table', async () => {
    const tables = await publicTables();
    const unprotected = tables
      .filter((t) => !(t.rls && t.forced))
      .map((t) => t.name)
      .filter((name) => !GLOBAL_TABLES.has(name) && !INTERNAL_TABLES.has(name));
    expect(unprotected).toEqual([]);
  });

  it('application role cannot access internal tables', async () => {
    const { rows } = await owner.query<{ allowed: boolean }>(
      `SELECT has_table_privilege($1, '_prisma_migrations', 'SELECT') AS allowed`,
      [appRole],
    );
    expect(rows).toEqual([{ allowed: false }]);
  });
});
