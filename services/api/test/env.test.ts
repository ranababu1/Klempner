import { describe, expect, it } from 'vitest';
import { ConfigError, loadConfig } from '../src/config/env';

describe('loadConfig', () => {
  it('applies defaults when optional variables are absent', () => {
    expect(loadConfig({})).toEqual({ nodeEnv: 'development', port: 3000 });
  });

  it('parses provided values', () => {
    expect(loadConfig({ NODE_ENV: 'production', PORT: '8080' })).toEqual({
      nodeEnv: 'production',
      port: 8080,
    });
  });

  it('rejects invalid values without echoing them', () => {
    const secretLooking = 'not-a-port-s3cr3t';
    try {
      loadConfig({ PORT: secretLooking });
      expect.unreachable('loadConfig should have thrown');
    } catch (error) {
      expect(error).toBeInstanceOf(ConfigError);
      expect((error as ConfigError).message).toContain('PORT');
      expect((error as ConfigError).message).not.toContain(secretLooking);
    }
  });

  it('rejects unknown environments', () => {
    expect(() => loadConfig({ NODE_ENV: 'prod' })).toThrow(ConfigError);
  });

  it('returns an immutable config', () => {
    expect(Object.isFrozen(loadConfig({}))).toBe(true);
  });
});
