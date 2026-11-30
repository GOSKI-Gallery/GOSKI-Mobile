import { test, expect } from '@playwright/test';
import { assertPageScreenshot } from '../utils/screenshot';
import { stabilizeDynamicContent } from '../utils/masking';

const PAGES = ['login', 'register', 'feed', 'profile'];
const THEMES = ['dark', 'light'];
const VIEWPORTS: Record<string, { width: number; height: number }> = {
  mobile: { width: 375, height: 812 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 900 },
};

test.describe('GOSKI Mobile App Visual Tests (static pages)', () => {
  for (const pageName of PAGES) {
    for (const theme of THEMES) {
      test.beforeEach(async ({ page }: { page: any }) => {
        await page.addInitScript((t: string) => {
          localStorage.setItem('theme', t);
          document.documentElement.setAttribute('data-theme', t);
        }, theme);
      });

      test(`should match ${pageName} in ${theme} theme`, async ({ page }: { page: any }) => {
        const baseUrl = process.env.BASE_URL || 'http://localhost:8080';
        await page.goto(`${baseUrl}/pages/${pageName}.html`);
        await page.waitForLoadState('networkidle');
        await stabilizeDynamicContent(page);
        await assertPageScreenshot(page, `static-${pageName}-${theme}`);
      });

      for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
        test(`should match ${pageName} at ${vpName} (${theme})`, async ({ page }: { page: any }) => {
          const baseUrl = process.env.BASE_URL || 'http://localhost:8080';
          await page.setViewportSize(vp);
          await page.goto(`${baseUrl}/pages/${pageName}.html`);
          await page.waitForLoadState('networkidle');
          await stabilizeDynamicContent(page);
          await assertPageScreenshot(page, `static-${pageName}-${vpName}-${theme}`);
        });
      }
    }
  }
});
