import { Page } from '@playwright/test';

export async function login(page: Page, username: string, password = 'secret_sauce') {
  await page.goto('/');
  await page.fill('[data-test="username"]', username);
  await page.fill('[data-test="password"]', password);
  await page.click('[data-test="login-button"]');
}

export const toNumber = (text: string | null) => Number((text ?? '').replace(/[^0-9.]/g, ''));
export const round2 = (n: number) => Math.round(n * 100) / 100;
