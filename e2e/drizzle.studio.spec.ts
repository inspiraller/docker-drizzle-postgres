import { expect, test } from '@playwright/test';

test('Database Tables and User Data Verification', async ({ page }) => {
  await page.goto('https://local.drizzle.studio/');
  await page.waitForLoadState('networkidle');

  // Test 1: Verify that required tables exist
  const requiredTables = ['strapi_roles', 'users', 'users_roles'];

  for (const tableName of requiredTables) {
    await expect(page.getByText(tableName, { exact: true })).toBeVisible({ timeout: 5000 });
    console.log(`✅ Table '${tableName}' found`);
  }

  // Test 2: Click on users table
  await page.getByText('users', { exact: true }).click();
  await page.waitForSelector('table');
  const adminUserRow = page.locator('tr', { hasText: 'admin' }).first();
  await expect(adminUserRow).toBeVisible({ timeout: 5000 });
  const adminRowText = await adminUserRow.textContent();

  expect(adminRowText).toContain('admin');
  expect(adminRowText).toMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);

  // Test 3: users_roles table
  await page.getByText('users_roles', { exact: true }).click();
  await page.waitForSelector('table');
  await expect(page.locator('tr').first()).toBeVisible();

  // Test 4: strapi_roles table
  await page.getByText('strapi_roles', { exact: true }).click();
  await page.waitForSelector('table');
  const adminRoleRow = page.locator('tr', { hasText: 'admin' }).first();
  await expect(adminRoleRow).toBeVisible({ timeout: 5000 });
  expect(await adminRoleRow.textContent()).toContain('admin');

  console.log('✅ All database tables and user data verification tests passed');
});
