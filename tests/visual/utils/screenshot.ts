import { type Page, expect } from '@playwright/test';

export async function assertPageScreenshot(
  page: Page,
  name: string,
  options: {
    fullPage?: boolean;
    maxDiffPixelRatio?: number;
  } = {},
): Promise<void> {
  await page.waitForLoadState('networkidle');

  await expect(page).toHaveScreenshot(`${name}.png`, {
    fullPage: options.fullPage ?? true,
    maxDiffPixelRatio: options.maxDiffPixelRatio ?? 0.01,
    threshold: 0.2,
    animations: 'disabled',
  });
}
