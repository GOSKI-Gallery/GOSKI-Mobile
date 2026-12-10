import { expect, test } from '@playwright/test';
import { ROUTES, seedTheme, waitForApp } from '../utils/app';

/**
 * Screenshots do app real (Expo Web).
 *
 * As réplicas HTML estáticas foram removidas: elas já divergiam do código
 * real (botão `bg-zinc-900` no lugar de `bg-accent`, input `bg-zinc-900` no
 * lugar de `bg-zinc-950`, SVG do logo redesenhado) e o `beforeEach` ficava
 * dentro do loop — o último tema registrado ("light") vencia para todos os
 * testes, então o "dark" nunca era renderizado.
 */
const THEMES = ['light', 'dark'] as const;
const PAGES = [
  { name: 'login', route: ROUTES.login },
  { name: 'register', route: ROUTES.register },
] as const;

test.describe('GOSKI Mobile — app real', () => {
  for (const { name, route } of PAGES) {
    for (const theme of THEMES) {
      test(`${name} no tema ${theme}`, async ({ page }) => {
        await seedTheme(page, theme);
        await page.goto(route);

        await waitForApp(page);

        await expect(page).toHaveScreenshot(`${name}-${theme}.png`, {
          fullPage: true,
          animations: 'disabled',
        });
      });
    }
  }
});
