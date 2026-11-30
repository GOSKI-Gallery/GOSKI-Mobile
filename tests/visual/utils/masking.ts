import { type Page, type Locator } from '@playwright/test';

export function getDynamicMasks(page: Page): Locator[] {
  return [
    page.locator('time'),
    page.locator('.relative-time'),
    page.locator('[data-testid="timestamp"]'),
    page.locator('[data-testid="avatar"]'),
  ];
}

export async function stabilizeDynamicContent(page: Page): Promise<void> {
  await page.evaluate(() => {
    document.querySelectorAll('time, [data-testid="timestamp"]').forEach((el) => {
      el.textContent = 'Jan 1, 2024';
    });
    document.querySelectorAll('.relative-time').forEach((el) => {
      el.textContent = '1 day ago';
    });
  });
}
