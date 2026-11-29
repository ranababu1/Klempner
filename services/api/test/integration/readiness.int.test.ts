import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, inject, it } from 'vitest';
import { AppModule } from '../../src/app.module';
import { loadConfig } from '../../src/config/env';

type HttpServer = Parameters<typeof request>[0];

describe('GET /health/ready with a database', () => {
  let app: INestApplication;
  let server: HttpServer;

  beforeAll(async () => {
    const config = loadConfig({ NODE_ENV: 'test', DATABASE_URL: inject('databaseUrl') });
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

  it('reports ready when the database is reachable', async () => {
    const response = await request(server).get('/health/ready').expect(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});
