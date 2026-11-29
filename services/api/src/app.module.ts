import { DynamicModule, Module } from '@nestjs/common';
import { APP_CONFIG } from './config/config.tokens';
import type { AppConfig } from './config/env';
import { HealthController } from './health/health.controller';

@Module({})
export class AppModule {
  static forRoot(config: AppConfig): DynamicModule {
    return {
      module: AppModule,
      global: true,
      controllers: [HealthController],
      providers: [{ provide: APP_CONFIG, useValue: config }],
      exports: [APP_CONFIG],
    };
  }
}
