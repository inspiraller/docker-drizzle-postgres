import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";
import { migrateDb } from "./migrate";
import { seedDb } from "./seed";

// Load environment variables
const myEnv = dotenv.config({ path: ".env" });
dotenvExpand.expand(myEnv);

async function main() {
  try {
    await migrateDb();   // Run migrations first
    await seedDb();      // Then seed admin user
  } catch (err) {
    console.error("❌ Migration or seed failed:", err);
    process.exit(1);
  }
}

main();
