import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
import { db } from '@tests/_util/setup_db'; // Import your db instance
import { users } from '@db/schema'; // Import your schema
import { eq } from 'drizzle-orm';

// Load environment variables
const myEnv = dotenv.config({ path: '.env' });
dotenvExpand.expand(myEnv);

const { ADMIN_EMAIL } = process.env;

describe('Database Tables user admin created', () => {
  beforeAll(() => {
    if (!ADMIN_EMAIL) {
      throw new Error('Missing ADMIN_EMAIL');
    }
  });

  it('should have admin user in users table', async () => {
    const adminUsers = await db
      .select()
      .from(users)
      .where(eq(users.username, 'admin'));

    expect(adminUsers.length).toBeGreaterThan(0);

    const adminUser = adminUsers[0];
    console.log('✅ Admin user found');

    // Verify admin email
    expect(adminUser.email).toBe(ADMIN_EMAIL);

    console.log('✅ Admin user email verified');
  });
});
