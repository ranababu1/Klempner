import { Inject, Module, OnApplicationShutdown } from '@nestjs/common';
import { APP_CONFIG } from '../config/config.tokens';
import type { AppConfig } from '../config/env';
import { IdentityService } from '../identity/identity.service';
import { TenancyService } from '../tenancy/tenancy.service';
import { createPrismaClient, PrismaClient } from './prisma';
import { ScopedDatabase } from './scoped-database';

export const PRISMA = Symbol('PRISMA');

@Module({
  providers: [
    {
      provide: PRISMA,
      inject: [APP_CONFIG],
      useFactory: (config: AppConfig) =>
        createPrismaClient({ connectionString: config.databaseUrl }),
    },
    {
      provide: ScopedDatabase,
      inject: [PRISMA],
      useFactory: (prisma: PrismaClient) => new ScopedDatabase(prisma),
    },
    {
      provide: TenancyService,
      inject: [ScopedDatabase],
      useFactory: (db: ScopedDatabase) => new TenancyService(db),
    },
    {
      provide: IdentityService,
      inject: [PRISMA],
      useFactory: (prisma: PrismaClient) => new IdentityService(prisma),
    },
  ],
  exports: [PRISMA, ScopedDatabase, TenancyService, IdentityService],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(@Inject(PRISMA) private readonly prisma: PrismaClient) {}

  async onApplicationShutdown(): Promise<void> {
    await this.prisma.$disconnect();
  }
}
