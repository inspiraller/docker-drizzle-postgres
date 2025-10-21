
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

import fs from "fs";
import path, {dirname} from "path";
import { fileURLToPath } from "url";

import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
const myEnv = dotenv.config({ path: '.env' });
dotenvExpand.expand(myEnv);


// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const {
  POSTGRES_HOST,
  POSTGRES_PORT,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DATABASE,
} = process.env;

if (!POSTGRES_HOST || !POSTGRES_PORT || !POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DATABASE) {
  throw new Error('❌ Missing Postgres environment variables');
}

export async function seedDb() {
  const pool = new Pool({
    host: POSTGRES_HOST,
    port: Number(POSTGRES_PORT),
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    database: POSTGRES_DATABASE,
  });

  const db = drizzle(pool);

  try {
    const seedsDir = path.join(__dirname, "seeds");
    const seedFiles = fs.readdirSync(seedsDir)
      .filter(file => file.endsWith(".ts") || file.endsWith(".js"))
      .sort(); // ensure 001, 002 order

    for (const file of seedFiles) {
      console.log(`🔹 Running seed: ${file}`);
      const seedModule = await import(path.join(seedsDir, file));
      if (typeof seedModule.seed === "function") {
        await seedModule.seed(db);
        console.log(`✅ Seed complete: ${file}`);
      } else {
        console.warn(`⚠️  Seed file ${file} does not export a 'seed' function`);
      }
    }
  } finally {
    await pool.end();
  }
}
