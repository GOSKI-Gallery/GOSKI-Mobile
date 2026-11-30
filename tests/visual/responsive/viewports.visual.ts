import { test, expect } from '@playwright/test';
import { assertPageScreenshot } from '../utils/screenshot';
import { getDynamicMasks, stabilizeDynamicContent } from '../utils/masking';
import { viewports, breakpoints } from '../fixtures/viewports';

test.describe('GOSKI Mobile - Responsive Visual Tests', () => {
  test.beforeEach(async ({ page }: { page: any }) => {
    const baseUrl = process.env.BASE_URL || 'http://localhost:19006';
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');
  });

  for (const breakpoint of breakpoints) {
    test(`should match at ${breakpoint} viewport`, async ({ page }: { page: any }) => {
      await page.setViewportSize(viewports[breakpoint]);
      await stabilizeDynamicContent(page);
      await assertPageScreenshot(page, `app-responsive-${breakpoint}`);
    });
  }
});
