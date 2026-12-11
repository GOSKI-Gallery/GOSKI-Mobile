import { type Page } from '@playwright/test';

export type Theme = 'light' | 'dark';

/**
 * Rotas do app (expo-router). O grupo `(auth)` não acrescenta segmento na
 * URL: `/` é o login e `/register` o cadastro.
 */
export const ROUTES = {
  login: '/',
  register: '/register',
} as const;

/**
 * Semeia o tema antes do app carregar.
 *
 * A chave é `theme` (DESIGN_SYSTEM §5) e o valor é `"light"`/`"dark"` — o
 * mesmo contrato do `useThemeStore` no mobile. No web o AsyncStorage usa o
 * `localStorage` com a mesma chave.
 *
 * A escrita só acontece se ainda não houver valor: o init script roda em
 * **toda** navegação, então sobrescrever sempre quebraria um teste que muda
 * a preferência e recarrega a página.
 */
export async function seedTheme(page: Page, theme: Theme): Promise<void> {
  await page.addInitScript((value: string) => {
    if (!window.localStorage.getItem('theme')) {
      window.localStorage.setItem('theme', value);
    }
  }, theme);
}

/** Espera o app hidratar (o store do tema só aplica a preferência depois do splash). */
export async function waitForApp(page: Page): Promise<void> {
  await page.waitForFunction(
    () => document.querySelectorAll('#root *').length > 20,
    undefined,
    { timeout: 30_000 }
  );
  await page.waitForTimeout(300);
}

/**
 * Normaliza uma cor hex para `#rrggbb` em minúsculas.
 *
 * O bundle pode emitir `#fff` ou `#ffffff` para o mesmo token — comparar
 * as duas formas direto quebraria o gate de regressão.
 */
export function normalizeHex(value: string): string {
  const hex = value.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(hex)) {
    return `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
  }
  if (/^#[0-9a-f]{6}$/.test(hex)) {
    return hex;
  }
  return hex;
}

/** Lê uma custom property do `:root` (as CSS vars do design system). */
export async function readCssVar(page: Page, name: string): Promise<string> {
  const value = await page.evaluate(
    (variable) =>
      getComputedStyle(document.documentElement).getPropertyValue(variable).trim(),
    name
  );
  return normalizeHex(value);
}

/** `true` quando o `<html>` está no tema escuro (classe `dark` do NativeWind). */
export async function isDarkTheme(page: Page): Promise<boolean> {
  return page.evaluate(() => document.documentElement.classList.contains('dark'));
}
