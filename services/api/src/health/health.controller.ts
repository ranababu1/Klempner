import { Controller, Get, Inject, ServiceUnavailableException } from '@nestjs/common';
import { PRISMA } from '../database/database.module';
import type { PrismaClient } from '../database/prisma';

export type HealthStatus = { status: 'ok' };

@Controller('health')
export class HealthController {
  constructor(@Inject(PRISMA) private readonly prisma: PrismaClient) {}

  /** Liveness probe: the process is up. No dependency checks. */
  @Get()
  live(): HealthStatus {
    return { status: 'ok' };
  }

  /** Readiness probe: the database is reachable. Redis is added when used. */
  @Get('ready')
  async ready(): Promise<HealthStatus> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      // Details stay server-side; the probe response reveals nothing.
      throw new ServiceUnavailableException({ status: 'unavailable' });
    }
    return { status: 'ok' };
  }
}
