import { expect, test } from '@playwright/test';
import { ROUTES, isDarkTheme, readCssVar, seedTheme, waitForApp } from '../utils/app';

/**
 * Gate de tema do app real.
 *
 * Verifica que a preferência persistida (chave `theme`) é aplicada de fato:
 * a classe `dark` do NativeWind no `<html>` e as CSS vars do design system.
 */
const THEMES = ['light', 'dark'] as const;

test.describe('tema do app (Expo Web)', () => {
  for (const theme of THEMES) {
    test(`aplica o tema ${theme} a partir da preferência persistida`, async ({ page }) => {
      await seedTheme(page, theme);
      await page.goto(ROUTES.login);

      await waitForApp(page);

      expect(await isDarkTheme(page)).toBe(theme === 'dark');
    });

    test(`emite as CSS vars do tema ${theme}`, async ({ page }) => {
      await seedTheme(page, theme);
      await page.goto(ROUTES.login);

      await waitForApp(page);

      const expected = theme === 'dark'
        ? {
            '--bg-body': '#09090b',
            '--bg-card': '#18181b',
            '--text-primary': '#fafafa',
            '--accent-text': '#b08bd9',
            '--color-accent': '#6b2fa0',
          }
        : {
            '--bg-body': '#fafafa',
            '--bg-card': '#ffffff',
            '--text-primary': '#09090b',
            '--accent-text': '#6b2fa0',
            '--color-accent': '#6b2fa0',
          };

      for (const [name, value] of Object.entries(expected)) {
        expect({ name, value: await readCssVar(page, name) }).toEqual({ name, value });
      }
    });
  }

  test('persistir o tema escolhido atualiza o atributo do documento', async ({ page }) => {
    await seedTheme(page, 'light');
    await page.goto(ROUTES.login);
    await waitForApp(page);

    expect(await isDarkTheme(page)).toBe(false);

    await page.evaluate(() => window.localStorage.setItem('theme', 'dark'));
    await page.reload();
    await waitForApp(page);

    expect(await isDarkTheme(page)).toBe(true);
  });
});
