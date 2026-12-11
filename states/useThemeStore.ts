import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Appearance, ColorSchemeName, Platform } from "react-native";
import { colorScheme } from "nativewind";

export type ThemeName = "light" | "dark";

/**
 * DESIGN_SYSTEM §5: "Persistência: localStorage (Web) / AsyncStorage (Mobile)
 * com chave `theme`". O valor persistido é `"light"` ou `"dark"`.
 */
export const THEME_STORAGE_KEY = "theme";

/**
 * Sem preferência armazenada **e** sem preferência do sistema, o app abre no
 * dark (DESIGN_SYSTEM §5).
 */
const DEFAULT_THEME: ThemeName = "dark";

interface ThemeState {
  /** `true` quando o tema ativo é o escuro. */
  isDark: boolean;
  /** `true` depois que a preferência persistida foi lida (evita flash de tema). */
  hydrated: boolean;
  /** `"system"` enquanto o usuário não tiver escolhido um tema explicitamente. */
  preference: "system" | ThemeName;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
  hydrate: () => Promise<void>;
  /** Aplica a preferência do sistema — só tem efeito se o usuário não escolheu. */
  syncSystemTheme: (scheme: ColorSchemeName | null | undefined) => void;
}

function toThemeName(
  scheme: ColorSchemeName | null | undefined
): ThemeName | null {
  return scheme === "dark" || scheme === "light" ? scheme : null;
}

/** Preferência do sistema, ou `null` quando o sistema não informa nada. */
export function getSystemTheme(): ThemeName | null {
  return toThemeName(Appearance.getColorScheme());
}

/**
 * Aplica o tema no motor de estilos (NativeWind).
 *
 * No web o runtime do NativeWind exige `darkMode: "class"` para permitir
 * override manual — sem DOM (SSR/Jest) não há nada a aplicar.
 */
function applyColorScheme(theme: ThemeName) {
  if (Platform.OS === "web" && typeof globalThis.window === "undefined") return;
  colorScheme.set(theme);
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  isDark: (getSystemTheme() ?? DEFAULT_THEME) === "dark",
  hydrated: false,
  preference: "system",

  setTheme: (theme) => {
    applyColorScheme(theme);
    set({ isDark: theme === "dark", preference: theme });
    void AsyncStorage.setItem(THEME_STORAGE_KEY, theme).catch(() => {});
  },

  toggleTheme: () => {
    get().setTheme(get().isDark ? "light" : "dark");
  },

  hydrate: async () => {
    let stored: string | null = null;
    try {
      stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      stored = null;
    }

    const explicit =
      stored === "light" || stored === "dark" ? (stored as ThemeName) : null;
    const theme = explicit ?? getSystemTheme() ?? DEFAULT_THEME;

    applyColorScheme(theme);
    set({
      isDark: theme === "dark",
      hydrated: true,
      preference: explicit ?? "system",
    });
  },

  syncSystemTheme: (scheme) => {
    if (get().preference !== "system") return;
    const theme = toThemeName(scheme);
    if (!theme) return;
    applyColorScheme(theme);
    set({ isDark: theme === "dark" });
  },
}));
