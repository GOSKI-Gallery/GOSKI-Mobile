import { expect, test, type Locator, type Page } from '@playwright/test';
import { contrastRatio, AA_TEXT } from '../../../lib/contrast';
import { ROUTES, seedTheme, waitForApp } from '../utils/app';

/**
 * Gate de contraste WCAG AA sobre o app real.
 *
 * Espelha `tests/visual/themes/contrast.visual.ts` do Web: mede o contraste
 * do texto renderizado contra o **fundo efetivo** (composto na hierarquia),
 * e não contra a paleta.
 *
 * Esta é a contraparte do `tests/lib/contrast.test.ts` (que valida os
 * tokens): aqui o que se mede é o que o usuário vê.
 */

interface Rgb {
  r: number;
  g: number;
  b: number;
  a: number;
}

function parseRgb(value: string): Rgb | null {
  const match = /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/i.exec(
    value
  );
  if (!match) return null;
  return {
    r: Number(match[1]),
    g: Number(match[2]),
    b: Number(match[3]),
    a: match[4] === undefined ? 1 : Number(match[4]),
  };
}

/** Fundo efetivo: sobe na árvore até achar a primeira cor opaca. */
async function effectiveBackground(locator: Locator): Promise<string> {
  return locator.evaluate((element) => {
    let node: Element | null = element;
    while (node) {
      const background = getComputedStyle(node).backgroundColor;
      const alpha = /rgba?\([^)]*?,\s*([\d.]+)\s*\)/.exec(background);
      const opacity = alpha ? Number(alpha[1]) : 1;
      if (background !== 'rgba(0, 0, 0, 0)' && opacity > 0) {
        return background;
      }
      node = node.parentElement;
    }
    return getComputedStyle(document.body).backgroundColor;
  });
}

async function contrastOf(page: Page, locator: Locator): Promise<number> {
  const color = await locator.evaluate((element) => getComputedStyle(element).color);
  const background = await effectiveBackground(locator);
  return contrastRatio(color, background);
}

const THEMES = ['light', 'dark'] as const;

test.describe('contraste WCAG AA no app real', () => {
  for (const theme of THEMES) {
    test.describe(`tema ${theme}`, () => {
      test.beforeEach(async ({ page }) => {
        await seedTheme(page, theme);
        await page.goto(ROUTES.login);
        await waitForApp(page);
      });

      test('título principal sobre o fundo da página', async ({ page }) => {
        const ratio = await contrastOf(page, page.getByText('Acompanhe as'));
        expect(ratio).toBeGreaterThanOrEqual(AA_TEXT);
      });

      test('label do campo sobre o fundo da página', async ({ page }) => {
        const ratio = await contrastOf(page, page.getByText('E-mail', { exact: true }));
        expect(ratio).toBeGreaterThanOrEqual(AA_TEXT);
      });

      test('texto do input sobre o fundo do input', async ({ page }) => {
        const input = page.getByPlaceholder('E-mail');
        // O react-native-web força `color: gray-400` enquanto o placeholder
        // está visível (`:placeholder-shown`). O texto real só aparece
        // depois de digitar — é esse estado que medimos.
        await input.fill('carlos@example.com');

        const color = await input.evaluate((element) => getComputedStyle(element).color);
        const background = await effectiveBackground(input);
        expect(contrastRatio(color, background)).toBeGreaterThanOrEqual(AA_TEXT);
      });

      test('placeholder do input é legível', async ({ page }) => {
        const input = page.getByPlaceholder('E-mail');
        const placeholder = await input.evaluate((element) =>
          getComputedStyle(element, '::placeholder').color
        );
        const background = await effectiveBackground(input);
        expect(contrastRatio(placeholder, background)).toBeGreaterThanOrEqual(AA_TEXT);
      });

      test('rótulo do botão primário sobre o fundo accent', async ({ page }) => {
        const label = page.getByText('Entrar', { exact: true });
        const ratio = await contrastOf(page, label);
        expect(ratio).toBeGreaterThanOrEqual(AA_TEXT);
      });

      test('texto de accent (destaque) sobre o fundo da página', async ({ page }) => {
        const ratio = await contrastOf(page, page.getByText('expressões'));
        expect(ratio).toBeGreaterThanOrEqual(AA_TEXT);
      });
    });
  }
});
