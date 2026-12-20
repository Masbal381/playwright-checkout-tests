import { test, expect } from '@playwright/test';
import { login, toNumber, round2 } from './helpers';

const TAX_RATE = 0.08;

test.describe('Cart and checkout', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'standard_user');
  });

  test('cart badge stays in sync when items are added and removed', async ({ page }) => {
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    await page.click('[data-test="remove-sauce-labs-backpack"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('item total, tax and grand total add up correctly', async ({ page }) => {
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');

    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', 'Test');
    await page.fill('[data-test="lastName"]', 'User');
    await page.fill('[data-test="postalCode"]', '44000');
    await page.click('[data-test="continue"]');

    const prices = (await page.locator('.inventory_item_price').allTextContents()).map(toNumber);
    const expectedSubtotal = round2(prices.reduce((sum, p) => sum + p, 0));

    const subtotal = toNumber(await page.locator('.summary_subtotal_label').textContent());
    const tax = toNumber(await page.locator('.summary_tax_label').textContent());
    const total = toNumber(await page.locator('.summary_total_label').textContent());

    expect(subtotal).toBe(expectedSubtotal);
    expect(tax).toBe(round2(subtotal * TAX_RATE));
    expect(total).toBe(round2(subtotal + tax));
  });

  test('checkout cannot continue without a postal code', async ({ page }) => {
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', 'Test');
    await page.fill('[data-test="lastName"]', 'User');
    await page.click('[data-test="continue"]');

    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
  });

  test('completed order shows confirmation and empties the cart', async ({ page }) => {
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', 'Test');
    await page.fill('[data-test="lastName"]', 'User');
    await page.fill('[data-test="postalCode"]', '44000');
    await page.click('[data-test="continue"]');
    await page.click('[data-test="finish"]');

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('sorting by price low to high really orders the prices', async ({ page }) => {
    await page.selectOption('[data-test="product-sort-container"]', 'lohi');
    const prices = (await page.locator('.inventory_item_price').allTextContents()).map(toNumber);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});
