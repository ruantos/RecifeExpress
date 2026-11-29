import 'dotenv/config';
import { createRequire } from 'node:module';
import { PrismaPg } from '@prisma/adapter-pg';

const require = createRequire(import.meta.url);
const { PrismaClient, Prisma } = require('@prisma/client');

export { Prisma };

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL deve ser configurada.');
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL, options: '-c timezone=UTC' });

export const prisma = new PrismaClient({ adapter });
