import { existsSync } from 'node:fs';
import { defineConfig } from 'prisma/config';

// Prisma 7 does not load .env automatically. Load the repository-root .env
// for local development when present; CI and deployments set real env vars.
if (existsSync('../../.env')) process.loadEnvFile('../../.env');

// Migrations run as the schema owner (ADR-0002). The application itself
// connects with DATABASE_URL as a non-owner role subject to RLS.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: process.env['MIGRATION_DATABASE_URL'] ?? '' },
});
