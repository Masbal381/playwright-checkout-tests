import { test, expect } from '@playwright/test';
import { login } from './helpers';

test.describe('Login and access control', () => {
  test('valid user lands on the products page', async ({ page }) => {
    await login(page, 'standard_user');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('locked out user is blocked with a clear message', async ({ page }) => {
    await login(page, 'locked_out_user');
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('wrong password is rejected', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_password');
    await expect(page.locator('[data-test="error"]')).toContainText('do not match');
  });

  test('empty username is rejected', async ({ page }) => {
    await login(page, '');
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
  });

  test('products page cannot be opened directly without logging in', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page.locator('[data-test="error"]')).toContainText('when you are logged in');
  });
});
