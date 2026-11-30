import { test, expect } from '@playwright/test';
import { assertPageScreenshot } from '../utils/screenshot';
import { getDynamicMasks, stabilizeDynamicContent } from '../utils/masking';
import { viewports, breakpoints } from '../fixtures/viewports';

test.describe('GOSKI Mobile - Dark Theme Visual Tests', () => {
  test.beforeEach(async ({ page }: { page: any }) => {
    const baseUrl = process.env.BASE_URL || 'http://localhost:19006';
    await page.addInitScript(() => {
      localStorage.setItem('theme', 'dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    });
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');
  });

  test('should match app in dark theme', async ({ page }: { page: any }) => {
    await stabilizeDynamicContent(page);
    await assertPageScreenshot(page, 'app-dark-theme');
  });

  for (const breakpoint of breakpoints) {
    test(`should match at ${breakpoint} viewport (dark)`, async ({ page }: { page: any }) => {
      await page.setViewportSize(viewports[breakpoint]);
      await stabilizeDynamicContent(page);
      await assertPageScreenshot(page, `app-dark-${breakpoint}`);
    });
  }
});
