/**
 * GOSKI design tokens — fonte única de verdade das cores do app Mobile.
 *
 * espelha DESIGN_SYSTEM.md (§1–§7), que é compartilhado com o GOSKI-Laravel.
 *
 * Consumido por:
 *  - `tailwind.config.js` (via `require`): emite as CSS vars `--*` para os dois
 *    temas e mapeia `colors.neutral` / `colors.accent` para essas vars.
 *  - `lib/theme.ts`: valores em runtime para props que não aceitam CSS var
 *    (`color` de SVG, `placeholderTextColor`, `tintColor`, sombras do RN).
 *
 * Por que CommonJS: o `tailwind.config.js` é carregado pelo PostCSS do
 * Tailwind CLI sob Node 20 no CI, onde `require()` de um módulo ESM não é
 * suportado. Mantendo o arquivo em CJS, uma única lista serve aos dois lados.
 *
 * NOTA: `rgba(r, g, b, a)` (vírgulas) em vez de `rgb(r g b / a)` — o React
 * Native só normaliza a sintaxe legada com vírgulas. O resultado visual é
 * idêntico ao token do Web.
 */

/** Tokens que não mudam entre os temas. */
const shared = {
  accent: "#6B2FA0",
  accentHover: "#5a2688",
  accentActive: "#4c1e70",
  accentLight: "rgba(107, 47, 160, 0.1)",
  accentLighter: "rgba(107, 47, 160, 0.05)",
  textOnAccent: "#ffffff",
  borderFocus: "#6B2FA0",
};

const light = {
  ...shared,
  body: "#fafafa",
  surface: "#ffffff",
  card: "#ffffff",
  header: "#ffffff",
  input: "#ffffff",
  overlay: "rgba(0, 0, 0, 0.6)",
  textPrimary: "#09090b",
  textSecondary: "#27272a",
  textMuted: "#52525b",
  textInverse: "#ffffff",
  accentText: "#6B2FA0",
  border: "#e4e4e7",
  borderCard: "rgba(9, 9, 11, 0.08)",
};

const dark = {
  ...shared,
  body: "#09090b",
  surface: "#101013",
  card: "#18181b",
  header: "#0c0c0f",
  input: "#18181b",
  overlay: "rgba(0, 0, 0, 0.8)",
  textPrimary: "#fafafa",
  textSecondary: "#e4e4e7",
  textMuted: "#a1a1aa",
  textInverse: "#09090b",
  accentText: "#B08BD9",
  border: "#27272a",
  borderCard: "rgba(255, 255, 255, 0.1)",
};

/**
 * Mapa token -> nome da CSS var. O mesmo nome usado pelo Web
 * (`resources/css/app.css`), para que as duas plataformas falem a mesma
 * língua e o gate de contraste possa comparar os dois.
 */
const cssVarNames = {
  body: "--bg-body",
  surface: "--bg-surface",
  card: "--bg-card",
  header: "--bg-header",
  input: "--bg-input",
  overlay: "--bg-overlay",
  textPrimary: "--text-primary",
  textSecondary: "--text-secondary",
  textMuted: "--text-muted",
  textInverse: "--text-inverse",
  textOnAccent: "--text-on-accent",
  accent: "--color-accent",
  accentHover: "--accent-hover",
  accentActive: "--accent-active",
  accentLight: "--accent-light",
  accentLighter: "--accent-lighter",
  accentText: "--accent-text",
  border: "--border-color",
  borderCard: "--border-card",
  borderFocus: "--border-focus",
};

/**
 * Sombra de botão por tema.
 *
 * O Web usa `--shadow-button` (box-shadow). O React Native não tem
 * box-shadow: a mesma intenção é expressa com `shadowColor`/`shadowOpacity`/
 * `shadowOffset`/`shadowRadius` (iOS) + `elevation` (Android).
 *
 * No dark a sombra é um **halo claro**: sombra preta sobre `#09090b` é
 * invisível (mesma armadilha corrigida no Web na issue #159).
 */
const shadows = {
  light: {
    button: {
      shadowColor: "#000000",
      shadowOpacity: 0.1,
      shadowRadius: 15,
      shadowOffset: { width: 0, height: 10 },
      elevation: 4,
    },
    dropdown: {
      shadowColor: "#000000",
      shadowOpacity: 0.12,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 8,
    },
  },
  dark: {
    button: {
      shadowColor: "#ffffff",
      shadowOpacity: 0.12,
      shadowRadius: 15,
      shadowOffset: { width: 0, height: 10 },
      elevation: 4,
    },
    dropdown: {
      shadowColor: "#ffffff",
      shadowOpacity: 0.14,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 8,
    },
  },
};

module.exports = { light, dark, shared, cssVarNames, shadows };
