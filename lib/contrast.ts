/**
 * Cálculo de contraste WCAG 2.x.
 *
 * Usado pelo gate automatizado do Mobile (`tests/lib/contrast.test.ts`),
 * espelhando o gate `tests/visual/themes/contrast.visual.ts` do Web.
 *
 * Referência: https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio
 */

export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

const HEX_RE = /^#([0-9a-f]{3,8})$/i;
const RGB_RE = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i;

/**
 * Converte uma cor CSS para RGBA.
 *
 * Suporta `#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`, `rgb()` e `rgba()` na
 * sintaxe legada (com vírgulas) — a sintaxe `rgb(r g b / a)` do CSS Color 4
 * não é suportada pelo `normalizeColor` do React Native.
 */
export function parseColor(color: string): Rgba | null {
  const value = color.trim();

  const hex = HEX_RE.exec(value);
  if (hex) {
    const digits = hex[1];
    const expand = (char: string) => parseInt(char + char, 16);
    if (digits.length === 3 || digits.length === 4) {
      const [r, g, b, a] = digits.split("").map(expand);
      return { r, g, b, a: digits.length === 4 ? a / 255 : 1 };
    }
    if (digits.length === 6 || digits.length === 8) {
      return {
        r: parseInt(digits.slice(0, 2), 16),
        g: parseInt(digits.slice(2, 4), 16),
        b: parseInt(digits.slice(4, 6), 16),
        a: digits.length === 8 ? parseInt(digits.slice(6, 8), 16) / 255 : 1,
      };
    }
    return null;
  }

  const rgb = RGB_RE.exec(value);
  if (rgb) {
    const [, r, g, b, a] = rgb;
    return {
      r: Number(r),
      g: Number(g),
      b: Number(b),
      a: a === undefined ? 1 : Number(a),
    };
  }

  return null;
}

/** Luminância relativa (WCAG 2.x). */
export function relativeLuminance(color: Rgba): number {
  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };

  return (
    0.2126 * channel(color.r) +
    0.7152 * channel(color.g) +
    0.0722 * channel(color.b)
  );
}

/** Compõe uma cor semitransparente sobre um fundo opaco. */
export function composite(fg: Rgba, bg: Rgba): Rgba {
  if (fg.a >= 1) return fg;
  return {
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  };
}

/**
 * Razão de contraste entre duas cores.
 *
 * O foreground é composto sobre o background quando tem alpha — é o que
 * acontece de verdade na tela (`--border-card` é `rgba(...)` sobre o card).
 */
export function contrastRatio(fg: string, bg: string): number {
  const fgColor = parseColor(fg);
  const bgColor = parseColor(bg);
  if (!fgColor || !bgColor) {
    throw new Error(`Cor não suportada: "${fg}" sobre "${bg}"`);
  }

  const opaqueBg = composite(bgColor, { r: 255, g: 255, b: 255, a: 1 });
  const opaqueFg = composite(fgColor, opaqueBg);

  const l1 = relativeLuminance(opaqueFg);
  const l2 = relativeLuminance(opaqueBg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

/** Mínimo WCAG AA para texto normal. */
export const AA_TEXT = 4.5;

/** Mínimo WCAG AA para texto grande (>= 24px, ou >= 18.66px em negrito). */
export const AA_LARGE_TEXT = 3;

/** Mínimo WCAG para componentes gráficos e bordas com significado. */
export const AA_NON_TEXT = 3;
