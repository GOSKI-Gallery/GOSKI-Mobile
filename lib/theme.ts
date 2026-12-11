import tokens from "./tokens";
import { useThemeStore } from "../states/useThemeStore";

export type ThemeName = "light" | "dark";
export type ThemeTokens = (typeof tokens)["light"];
export type ShadowTokens = (typeof tokens)["shadows"]["light"]["button"];

/**
 * Tokens do tema ativo.
 *
 * Use para props que não aceitam CSS var (`color` de SVG, `placeholderTextColor`,
 * `tintColor`). Para tudo que é cor de superfície/texto, prefira as classes
 * semânticas do Tailwind (`bg-neutral-card`, `text-neutral-textPrimary`),
 * que trocam sozinhas com o tema.
 */
export function useTheme(): ThemeTokens {
  const isDark = useThemeStore((state) => state.isDark);
  return isDark ? tokens.dark : tokens.light;
}

/**
 * Sombra de elevação do tema ativo.
 *
 * No dark é um halo claro: sombra preta sobre `#09090b` é invisível.
 */
export function useThemeShadow(
  kind: "button" | "dropdown" = "button"
): ShadowTokens {
  const isDark = useThemeStore((state) => state.isDark);
  return isDark
    ? tokens.shadows.dark[kind]
    : tokens.shadows.light[kind];
}

export { tokens };
