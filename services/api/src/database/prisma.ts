import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

export type { Prisma } from '../generated/prisma/client';
export { PrismaClient };

export type PrismaClientOptions = Readonly<{
  connectionString: string;
  /** Maximum pooled connections. */
  maxConnections?: number;
}>;

export function createPrismaClient(options: PrismaClientOptions): PrismaClient {
  const adapter = new PrismaPg({
    connectionString: options.connectionString,
    max: options.maxConnections ?? 10,
  });
  return new PrismaClient({ adapter });
}
