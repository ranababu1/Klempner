import { Controller, Get } from '@nestjs/common';

export type HealthStatus = { status: 'ok' };

@Controller('health')
export class HealthController {
  /** Liveness probe. Readiness checks (database, cache) are added with those dependencies. */
  @Get()
  check(): HealthStatus {
    return { status: 'ok' };
  }
}
