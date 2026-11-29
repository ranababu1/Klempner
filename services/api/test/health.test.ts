import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module';
import { loadConfig } from '../src/config/env';

type HttpServer = Parameters<typeof request>[0];

// Port 1 refuses connections, so readiness fails fast without a database.
const UNREACHABLE_DATABASE_URL = 'postgresql://app:pw@127.0.0.1:1/klempner';

describe('health endpoints without a database', () => {
  let app: INestApplication;
  let server: HttpServer;

  beforeAll(async () => {
    const config = loadConfig({ NODE_ENV: 'test', DATABASE_URL: UNREACHABLE_DATABASE_URL });
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule.forRoot(config)],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
    server = app.getHttpServer() as HttpServer;
  });

  afterAll(async () => {
    await app.close();
  });

  it('reports liveness', async () => {
    const response = await request(server).get('/health').expect(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('reports not ready, without leaking error details, when the database is unreachable', async () => {
    const response = await request(server).get('/health/ready').expect(503);
    expect(JSON.stringify(response.body)).not.toMatch(/ECONNREFUSED|127\.0\.0\.1|password/i);
  });

  it('returns 404 for unknown routes', async () => {
    await request(server).get('/does-not-exist').expect(404);
  });
});
