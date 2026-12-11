export type ThemeName = "light" | "dark";

export interface ThemeTokens {
  accent: string;
  accentHover: string;
  accentActive: string;
  accentLight: string;
  accentLighter: string;
  textOnAccent: string;
  borderFocus: string;
  body: string;
  surface: string;
  card: string;
  header: string;
  input: string;
  overlay: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  accentText: string;
  border: string;
  borderCard: string;
}

export interface ShadowTokens {
  shadowColor: string;
  shadowOpacity: number;
  shadowRadius: number;
  shadowOffset: { width: number; height: number };
  elevation: number;
}

export interface TokenBundle {
  light: ThemeTokens;
  dark: ThemeTokens;
  shared: Omit<
    ThemeTokens,
    | "body"
    | "surface"
    | "card"
    | "header"
    | "input"
    | "overlay"
    | "textPrimary"
    | "textSecondary"
    | "textMuted"
    | "textInverse"
    | "accentText"
    | "border"
    | "borderCard"
  >;
  cssVarNames: Record<keyof ThemeTokens, string>;
  shadows: Record<ThemeName, { button: ShadowTokens; dropdown: ShadowTokens }>;
}

declare const tokens: TokenBundle;
export default tokens;
