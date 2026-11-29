import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import pg from 'pg';
import type { TestProject } from 'vitest/node';
import { ensureAppLoginRole } from '../../scripts/ensure-app-login-role.mjs';

declare module 'vitest' {
  export interface ProvidedContext {
    /** Application role (RLS-enforced) connection to the test database. */
    databaseUrl: string;
    /** Schema-owner connection, for catalog inspection and fixtures only. */
    ownerDatabaseUrl: string;
  }
}

function withDatabase(url: string, database: string): string {
  const parsed = new URL(url);
  parsed.pathname = `/${database}`;
  return parsed.toString();
}

/**
 * Recreates `<database>_test`, applies all migrations as the schema owner,
 * and provisions the application login role. Tests then connect as that
 * non-owner role so row-level security is genuinely exercised.
 */
export default async function setup(project: TestProject): Promise<void> {
  if (existsSync('../../.env')) process.loadEnvFile('../../.env');
  const migrationUrl = process.env['MIGRATION_DATABASE_URL'];
  const appUrl = process.env['DATABASE_URL'];
  if (!migrationUrl || !appUrl) {
    throw new Error(
      'Integration tests need MIGRATION_DATABASE_URL and DATABASE_URL (see docs/development.md).',
    );
  }

  const testDatabase = `${new URL(migrationUrl).pathname.slice(1)}_test`;
  if (!testDatabase.endsWith('_test')) throw new Error('Refusing to recreate a non-test database');

  const admin = new pg.Client({ connectionString: withDatabase(migrationUrl, 'postgres') });
  await admin.connect();
  try {
    const name = admin.escapeIdentifier(testDatabase);
    await admin.query(`DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
    await admin.query(`CREATE DATABASE ${name}`);
  } finally {
    await admin.end();
  }

  const ownerUrl = withDatabase(migrationUrl, testDatabase);
  const prismaCli = createRequire(import.meta.url).resolve('prisma/build/index.js');
  execFileSync(process.execPath, [prismaCli, 'migrate', 'deploy'], {
    env: { ...process.env, MIGRATION_DATABASE_URL: ownerUrl },
    stdio: 'pipe',
  });
  await ensureAppLoginRole(ownerUrl, appUrl);

  project.provide('databaseUrl', withDatabase(appUrl, testDatabase));
  project.provide('ownerDatabaseUrl', ownerUrl);
}
