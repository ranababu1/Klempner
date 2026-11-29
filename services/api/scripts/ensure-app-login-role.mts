/**
 * Provisions the application login role for local development and tests.
 *
 * Reads the login name and password from DATABASE_URL, connects with the
 * schema-owner MIGRATION_DATABASE_URL, and creates (or updates the password
 * of) that role as a member of the NOLOGIN group role `klempner_app`.
 * Run after migrations, because the migrations create `klempner_app`.
 *
 * Deployed environments provision login roles through infrastructure, not
 * this script. Usage: node scripts/ensure-app-login-role.mts
 */
import { existsSync } from 'node:fs';
import pg from 'pg';

const GROUP_ROLE = 'klempner_app';

export async function ensureAppLoginRole(migrationUrl: string, appUrl: string): Promise<void> {
  const app = new URL(appUrl);
  const loginName = decodeURIComponent(app.username);
  const password = decodeURIComponent(app.password);
  if (!loginName || !password) {
    throw new Error('DATABASE_URL must include a username and password');
  }

  const client = new pg.Client({ connectionString: migrationUrl });
  await client.connect();
  try {
    const ident = client.escapeIdentifier(loginName);
    const secret = client.escapeLiteral(password);
    const existing = await client.query('SELECT 1 FROM pg_roles WHERE rolname = $1', [loginName]);
    if (existing.rowCount === 0) {
      await client.query(
        `CREATE ROLE ${ident} LOGIN PASSWORD ${secret} NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE`,
      );
    } else {
      await client.query(
        `ALTER ROLE ${ident} LOGIN PASSWORD ${secret} NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE`,
      );
    }
    await client.query(`GRANT ${client.escapeIdentifier(GROUP_ROLE)} TO ${ident}`);

    const check = await client.query<{ rolsuper: boolean; rolbypassrls: boolean }>(
      'SELECT rolsuper, rolbypassrls FROM pg_roles WHERE rolname = $1',
      [loginName],
    );
    const role = check.rows[0];
    if (!role || role.rolsuper || role.rolbypassrls) {
      throw new Error(`Role ${loginName} must exist without SUPERUSER or BYPASSRLS`);
    }
  } finally {
    await client.end();
  }
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

if (process.argv[1] && import.meta.filename === process.argv[1]) {
  if (existsSync('../../.env')) process.loadEnvFile('../../.env');
  ensureAppLoginRole(requireEnv('MIGRATION_DATABASE_URL'), requireEnv('DATABASE_URL')).then(
    () => {
      console.log('Application login role is provisioned.');
    },
    (error: unknown) => {
      console.error(error instanceof Error ? error.message : error);
      process.exitCode = 1;
    },
  );
}
