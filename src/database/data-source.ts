import 'reflect-metadata';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { DataSource } from 'typeorm';
import { ALL_ENTITIES } from './entities.js';

function loadEnvIfPresent() {
  const envPath = resolve(import.meta.dirname, '../../.env');
  if (!existsSync(envPath)) return;
  const content = readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvIfPresent();

const databaseUrl =
  process.env.DATABASE_URL ??
  'postgresql://postgres:postgres@127.0.0.1:5433/ssj_db?schema=public';
const needsSsl =
  /neon\.tech/i.test(databaseUrl) ||
  /sslmode=require/i.test(databaseUrl) ||
  process.env.NODE_ENV === 'production';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: databaseUrl,
  entities: ALL_ENTITIES,
  migrations: [resolve(import.meta.dirname, 'migrations/*.js')],
  synchronize: false,
  ssl: needsSsl ? { rejectUnauthorized: false } : false,
  logging: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
});
