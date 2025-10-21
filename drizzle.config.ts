import { defineConfig } from 'drizzle-kit';

import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';

const envFile = '.env';
const myEnv = dotenv.config({ path: envFile });
dotenvExpand.expand(myEnv);

const {
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DATABASE,
  POSTGRES_PORT,
  POSTGRES_HOST,
  POSTGRES_CONTAINER,
  DRIZZLE_OUT,
} = process.env;

if (
  !POSTGRES_USER ||
  !POSTGRES_PASSWORD ||
  !POSTGRES_DATABASE ||
  !POSTGRES_PORT ||
  !POSTGRES_HOST ||
  !POSTGRES_CONTAINER ||
  !DRIZZLE_OUT
) {
  throw new Error('❌ Missing Postgres environment variables');
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './db/schema.ts',
  out: DRIZZLE_OUT,
  dbCredentials: {
    host: POSTGRES_HOST,
    port: Number(POSTGRES_PORT),
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    database: POSTGRES_DATABASE,
    ssl: POSTGRES_HOST !== 'localhost'
  },
});
