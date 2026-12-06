const { light, dark, cssVarNames } = require("./lib/tokens");

/** @type {import('tailwindcss').Config} */

/**
 * Tokens semânticos são emitidos como CSS vars (`:root` = light,
 * `.dark:root` = dark) e consumidos via `var(--*)`.
 *
 * Por que CSS vars e não `dark:` em cada uso:
 *  - o mesmo nome de token existe no Web (`resources/css/app.css`), então o
 *    gate de contraste pode comparar as duas plataformas;
 *  - uma classe por token (`bg-neutral-card`) em vez de duas
 *    (`bg-white dark:bg-zinc-900`) — não existe par light/dark para esquecer;
 *  - o React Native resolve `var(--*)` em runtime, então a troca de tema é
 *    instantânea e o valor vem sempre da mesma fonte.
 */
const semanticColor = (name) => `var(${cssVarNames[name]})`;

const neutral = {
  body: semanticColor("body"),
  surface: semanticColor("surface"),
  card: semanticColor("card"),
  header: semanticColor("header"),
  input: semanticColor("input"),
  overlay: semanticColor("overlay"),
  textPrimary: semanticColor("textPrimary"),
  textSecondary: semanticColor("textSecondary"),
  textMuted: semanticColor("textMuted"),
  textInverse: semanticColor("textInverse"),
  textOnAccent: semanticColor("textOnAccent"),
  accentText: semanticColor("accentText"),
  border: semanticColor("border"),
  borderCard: semanticColor("borderCard"),
  borderFocus: semanticColor("borderFocus"),
};

const accent = {
  DEFAULT: semanticColor("accent"),
  hover: semanticColor("accentHover"),
  active: semanticColor("accentActive"),
  light: semanticColor("accentLight"),
  lighter: semanticColor("accentLighter"),
  /** Accent usado como **texto**: `#6B2FA0` no light, `#B08BD9` no dark. */
  text: semanticColor("accentText"),
  /** Texto **sobre** fundo accent: branco nos dois temas. */
  on: semanticColor("textOnAccent"),
};

/**
 * Emite as CSS vars dos dois temas.
 *
 * No web, `.dark:root` responde à classe `dark` que o NativeWind coloca no
 * `<html>` quando `colorScheme.set()` é chamado. No nativo, o runtime do
 * NativeWind registra os dois valores e escolhe em runtime conforme o
 * `colorScheme` ativo.
 */
function emitThemeVariables({ addBase }) {
  const varsFor = (bundle) =>
    Object.entries(cssVarNames).reduce((acc, [token, varName]) => {
      acc[varName] = bundle[token];
      return acc;
    }, {});

  addBase({
    ":root": varsFor(light),
    ".dark:root": varsFor(dark),
  });
}

module.exports = {
  // `class` (e não `media`) é obrigatório: é o único modo em que o
  // `colorScheme.set()` do NativeWind consegue forçar um tema manualmente —
  // no web o runtime lança erro em modo `media`, e no nativo o runtime
  // translate a classe em `prefers-color-scheme` resolvido em runtime.
  darkMode: "class",
  content: [
    "./index.ts",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./states/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        krona: ["KronaOne-Regular"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      colors: {
        /* Zinc palette (base) — use apenas para valores independentes de tema */
        zinc: {
          50: "#fafafa",
          100: "#f4f4f5",
          200: "#e4e4e7",
          300: "#d4d4d8",
          400: "#a1a1aa",
          500: "#71717a",
          600: "#52525b",
          700: "#3f3f46",
          800: "#27272a",
          900: "#18181b",
          950: "#09090b",
        },
        /* Accent: família #6B2FA0 */
        accent,
        /* Tokens semânticos — espelham as CSS vars do Web */
        neutral,
      },
    },
  },
  plugins: [emitThemeVariables],
};
