import tokens from "../../lib/tokens";

/* eslint-disable @typescript-eslint/no-var-requires */
const config = require("../../tailwind.config");

/**
 * Contrato dos tokens entre Web e Mobile.
 *
 * DESIGN_SYSTEM.md é a fonte da verdade; este teste é a trava que impede o
 * Mobile de voltar a ter tokens " só com a coluna dark" (o bug da PR #94) ou
 * de renomear uma CSS var que o Web já usa.
 */

/** Nomes de CSS var do Web (`resources/css/app.css`). */
const WEB_CSS_VARS = [
  "--bg-body",
  "--bg-surface",
  "--bg-card",
  "--bg-header",
  "--bg-input",
  "--bg-overlay",
  "--text-primary",
  "--text-secondary",
  "--text-muted",
  "--text-inverse",
  "--text-on-accent",
  "--accent-text",
  "--color-accent",
  "--accent-hover",
  "--accent-active",
  "--accent-light",
  "--accent-lighter",
  "--border-color",
  "--border-card",
  "--border-focus",
];

/** Valores esperados — espelham DESIGN_SYSTEM.md §1 e §2. */
const EXPECTED = {
  light: {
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
    textOnAccent: "#ffffff",
    accentText: "#6B2FA0",
    accent: "#6B2FA0",
    accentHover: "#5a2688",
    accentActive: "#4c1e70",
    border: "#e4e4e7",
    borderFocus: "#6B2FA0",
  },
  dark: {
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
    textOnAccent: "#ffffff",
    accentText: "#B08BD9",
    accent: "#6B2FA0",
    accentHover: "#5a2688",
    accentActive: "#4c1e70",
    border: "#27272a",
    borderFocus: "#6B2FA0",
  },
};

describe("tokens do design system", () => {
  it("mantém os nomes de CSS var usados pelo Web", () => {
    expect(Object.values(tokens.cssVarNames).sort()).toEqual(
      [...WEB_CSS_VARS].sort()
    );
  });

  it.each(["light", "dark"] as const)(
    "todos os tokens têm o valor esperado no tema %s",
    (theme) => {
      const bundle = tokens[theme] as unknown as Record<string, string>;
      Object.entries(EXPECTED[theme]).forEach(([token, value]) => {
        expect({ token, value: bundle[token] }).toEqual({ token, value });
      });
    }
  );

  it("todo token tem par light e dark (nenhum token é só dark)", () => {
    const lightKeys = Object.keys(tokens.light).sort();
    const darkKeys = Object.keys(tokens.dark).sort();
    expect(lightKeys).toEqual(darkKeys);
  });

  it("nenhum token semântico tem o mesmo valor nos dois temas sem ser compartilhado", () => {
    const shared = new Set(Object.keys(tokens.shared));
    const themeDependent = Object.keys(tokens.light).filter((key) => !shared.has(key));
    themeDependent.forEach((key) => {
      const lightValue = (tokens.light as unknown as Record<string, string>)[key];
      const darkValue = (tokens.dark as unknown as Record<string, string>)[key];
      expect({ key, same: lightValue === darkValue }).toEqual({
        key,
        same: false,
      });
    });
  });
});

describe("tailwind.config.js", () => {
  it("usa darkMode class para permitir override manual do tema", () => {
    expect(config.darkMode).toBe("class");
  });

  it("aponta o content para o entrypoint real", () => {
    expect(config.content).toContain("./index.ts");
    expect(config.content).not.toContain("./App.tsx");
  });

  it("mapeia cada token semântico para a sua CSS var", () => {
    const colors = config.theme.extend.colors;

    Object.entries(tokens.cssVarNames).forEach(([token, varName]) => {
      const expected = `var(${varName})`;
      const found = [colors.neutral, colors.accent].some((group: Record<string, string>) =>
        Object.values(group).includes(expected)
      );
      expect({ token, found }).toEqual({ token, found: true });
    });
  });

  it("emite as CSS vars dos dois temas", () => {
    const emitted: Record<string, Record<string, string>> = {};
    const plugin = config.plugins[0];
    plugin({
      addBase: (base: Record<string, Record<string, string>>) => {
        Object.assign(emitted, base);
      },
    });

    expect(Object.keys(emitted)).toEqual([":root", ".dark:root"]);

    Object.entries(tokens.cssVarNames).forEach(([token, varName]) => {
      expect({ token, value: emitted[":root"][varName] }).toEqual({
        token,
        value: (tokens.light as unknown as Record<string, string>)[token],
      });
      expect({ token, value: emitted[".dark:root"][varName] }).toEqual({
        token,
        value: (tokens.dark as unknown as Record<string, string>)[token],
      });
    });
  });
});
