import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';

// Load environment variables
const myEnv = dotenv.config({ path: '.env' });
dotenvExpand.expand(myEnv);

const { ADMIN_EMAIL } = process.env;

if (!ADMIN_EMAIL) {
  throw new Error('Missing ADMIN_EMAIL');
}

import { expect, test } from '@playwright/test';

test('Database Tables and User Data Verification', async ({
  page,
  context,
}) => {
  await page.goto('https://local.drizzle.studio/');

  await page.waitForLoadState('networkidle');

  // Test  all tables exist
  const requiredTables = ['strapi_roles', 'users', 'users_roles'];
  for (const tableName of requiredTables) {
    await expect(
      page.locator('p').filter({ hasText: new RegExp(`^${tableName}$`) }),
    ).toBeVisible({ timeout: 15000 });
    console.log(`✅ Table '${tableName}' found`);
  }

  // Test - click users table
  await page
    .locator('p')
    .filter({ hasText: /^users$/ })
    .first()
    .click();

  // Test - column header email is created
  const emailHeader = page
    .locator('[role="columnheader"]', {
      has: page.locator('text=/email/i'),
    })
    .first();
  await emailHeader.waitFor();
  const colIndex = await emailHeader.getAttribute('aria-colindex');
  console.log(
    '✅ Table users - column header Email exists with colindex=',
    colIndex,
  );

  // Test - row exists with ADMIN_EMAIL
  const rowCell = page
    .locator('[role="row"]', {
      has: page.locator(`[aria-colindex="${colIndex}"]`, {
        hasText: ADMIN_EMAIL,
      }),
    })
    .first();

  await expect(rowCell).toBeVisible();

  console.log('✅ ADMIN_EMAIL=', ADMIN_EMAIL, 'exists in table users');
  console.log('✅ All tests passed');
});
