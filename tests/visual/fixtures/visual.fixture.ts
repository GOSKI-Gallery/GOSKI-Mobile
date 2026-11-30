import { test as base, expect, type Page } from '@playwright/test';

interface VisualFixtures {
  visualPage: Page;
}

export const test = base.extend<VisualFixtures>({
  visualPage: async ({ page }: { page: Page }, use: any) => {
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
          caret-color: transparent !important;
        }
      `,
    });
    await use(page);
  },
});

export { expect };
