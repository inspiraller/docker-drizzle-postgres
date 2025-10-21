
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { migrate } from "drizzle-orm/node-postgres/migrator";

import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
const myEnv = dotenv.config({ path: '.env' });
dotenvExpand.expand(myEnv);

const {
  POSTGRES_HOST,
  POSTGRES_PORT,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DATABASE,
  DRIZZLE_OUT
} = process.env;

if (!POSTGRES_HOST || !POSTGRES_PORT || !POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DATABASE) {
  throw new Error('❌ Missing Postgres environment variables');
}


export async function migrateDb() {
  if (!DRIZZLE_OUT) {
    throw new Error('❌ Missing Postgres environment variable: DRIZZLE_OUT');
  }
  const pool = new Pool({
    host: POSTGRES_HOST,
    port: Number(POSTGRES_PORT),
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    database: POSTGRES_DATABASE,
  });

  const db = drizzle(pool);

  try {
    console.log("🚀 Running migrations...");
    await migrate(db, { migrationsFolder: DRIZZLE_OUT });
    console.log("✅ Migrations complete!");
  } finally {
    await pool.end();
  }
}