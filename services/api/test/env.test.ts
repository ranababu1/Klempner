import { describe, expect, it } from 'vitest';
import { ConfigError, loadConfig } from '../src/config/env';

const DATABASE_URL = 'postgresql://app:pw@localhost:5432/klempner';

describe('loadConfig', () => {
  it('applies defaults when optional variables are absent', () => {
    expect(loadConfig({ DATABASE_URL })).toEqual({
      nodeEnv: 'development',
      port: 3000,
      databaseUrl: DATABASE_URL,
    });
  });

  it('parses provided values', () => {
    expect(loadConfig({ NODE_ENV: 'production', PORT: '8080', DATABASE_URL })).toEqual({
      nodeEnv: 'production',
      port: 8080,
      databaseUrl: DATABASE_URL,
    });
  });

  it('requires DATABASE_URL', () => {
    expect(() => loadConfig({})).toThrow(/DATABASE_URL/);
  });

  it('rejects non-PostgreSQL database URLs', () => {
    expect(() => loadConfig({ DATABASE_URL: 'mysql://app:pw@localhost/db' })).toThrow(ConfigError);
  });

  it('rejects invalid values without echoing them', () => {
    const secretLooking = 'postgresql-ish-s3cr3t-value';
    for (const source of [{ DATABASE_URL, PORT: secretLooking }, { DATABASE_URL: secretLooking }]) {
      try {
        loadConfig(source);
        expect.unreachable('loadConfig should have thrown');
      } catch (error) {
        expect(error).toBeInstanceOf(ConfigError);
        expect((error as ConfigError).message).not.toContain(secretLooking);
      }
    }
  });

  it('rejects unknown environments', () => {
    expect(() => loadConfig({ NODE_ENV: 'prod', DATABASE_URL })).toThrow(ConfigError);
  });

  it('returns an immutable config', () => {
    expect(Object.isFrozen(loadConfig({ DATABASE_URL }))).toBe(true);
  });
});
