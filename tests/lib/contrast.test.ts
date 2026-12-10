import tokens from "../../lib/tokens";
import { AA_TEXT, contrastRatio } from "../../lib/contrast";

/**
 * Gate de contraste WCAG AA do Mobile.
 *
 * espelha `tests/visual/themes/contrast.visual.ts` do Web: mede o contraste
 * contra o fundo **efetivo** (composto na hierarquia), não contra a paleta.
 *
 * Cada par abaixo existe de verdade na UI — se alguém trocar a cor de um
 * token, este gate falha.
 */

type ThemeName = "light" | "dark";

const PAIRS: Array<{
  description: string;
  theme: ThemeName;
  fg: (t: (typeof tokens)[ThemeName]) => string;
  bg: (t: (typeof tokens)[ThemeName]) => string;
  min?: number;
}> = [
  {
    description: "texto primário sobre o fundo da página",
    theme: "light",
    fg: (t) => t.textPrimary,
    bg: (t) => t.body,
  },
  {
    description: "texto primário sobre o fundo da página",
    theme: "dark",
    fg: (t) => t.textPrimary,
    bg: (t) => t.body,
  },
  {
    description: "texto primário sobre card",
    theme: "light",
    fg: (t) => t.textPrimary,
    bg: (t) => t.card,
  },
  {
    description: "texto primário sobre card",
    theme: "dark",
    fg: (t) => t.textPrimary,
    bg: (t) => t.card,
  },
  {
    description: "texto primário sobre superfície",
    theme: "light",
    fg: (t) => t.textPrimary,
    bg: (t) => t.surface,
  },
  {
    description: "texto primário sobre superfície",
    theme: "dark",
    fg: (t) => t.textPrimary,
    bg: (t) => t.surface,
  },
  {
    description: "texto primário sobre header",
    theme: "light",
    fg: (t) => t.textPrimary,
    bg: (t) => t.header,
  },
  {
    description: "texto primário sobre header",
    theme: "dark",
    fg: (t) => t.textPrimary,
    bg: (t) => t.header,
  },
  {
    description: "texto secundário sobre o fundo da página",
    theme: "light",
    fg: (t) => t.textSecondary,
    bg: (t) => t.body,
  },
  {
    description: "texto secundário sobre o fundo da página",
    theme: "dark",
    fg: (t) => t.textSecondary,
    bg: (t) => t.body,
  },
  {
    description: "texto secundário sobre card",
    theme: "light",
    fg: (t) => t.textSecondary,
    bg: (t) => t.card,
  },
  {
    description: "texto secundário sobre card",
    theme: "dark",
    fg: (t) => t.textSecondary,
    bg: (t) => t.card,
  },
  {
    description: "texto muted sobre o fundo da página",
    theme: "light",
    fg: (t) => t.textMuted,
    bg: (t) => t.body,
  },
  {
    description: "texto muted sobre o fundo da página",
    theme: "dark",
    fg: (t) => t.textMuted,
    bg: (t) => t.body,
  },
  {
    description: "texto muted sobre card",
    theme: "light",
    fg: (t) => t.textMuted,
    bg: (t) => t.card,
  },
  {
    description: "texto muted sobre card",
    theme: "dark",
    fg: (t) => t.textMuted,
    bg: (t) => t.card,
  },
  {
    description: "texto sobre fundo accent",
    theme: "light",
    fg: (t) => t.textOnAccent,
    bg: (t) => t.accent,
  },
  {
    description: "texto sobre fundo accent",
    theme: "dark",
    fg: (t) => t.textOnAccent,
    bg: (t) => t.accent,
  },
  {
    description: "accent usado como texto sobre o fundo da página",
    theme: "light",
    fg: (t) => t.accentText,
    bg: (t) => t.body,
  },
  {
    description: "accent usado como texto sobre o fundo da página",
    theme: "dark",
    fg: (t) => t.accentText,
    bg: (t) => t.body,
  },
  {
    description: "accent usado como texto sobre card",
    theme: "light",
    fg: (t) => t.accentText,
    bg: (t) => t.card,
  },
  {
    description: "accent usado como texto sobre card",
    theme: "dark",
    fg: (t) => t.accentText,
    bg: (t) => t.card,
  },
  {
    description: "texto do input sobre o fundo do input",
    theme: "light",
    fg: (t) => t.textPrimary,
    bg: (t) => t.input,
  },
  {
    description: "texto do input sobre o fundo do input",
    theme: "dark",
    fg: (t) => t.textPrimary,
    bg: (t) => t.input,
  },
];

describe("gate de contraste WCAG AA", () => {
  it.each(PAIRS)(
    "$theme — $description",
    ({ theme, fg, bg, min = AA_TEXT }) => {
      const bundle = tokens[theme];
      const ratio = contrastRatio(fg(bundle), bg(bundle));
      expect({ theme, ratio: Number(ratio.toFixed(2)) }).toMatchObject({
        theme,
        ratio: expect.any(Number),
      });
      expect(ratio).toBeGreaterThanOrEqual(min);
    }
  );
});

describe("regras de contraste do DESIGN_SYSTEM", () => {
  it("accent como texto nunca usa #6B2FA0 no tema escuro", () => {
    // #6B2FA0 sobre #09090b dá 2.4:1 — reproibido pelo DESIGN_SYSTEM §1.
    expect(tokens.dark.accentText).not.toBe("#6B2FA0");
    expect(tokens.dark.accentText).toBe("#B08BD9");
  });

  it("texto sobre accent é sempre branco", () => {
    expect(tokens.light.textOnAccent).toBe("#ffffff");
    expect(tokens.dark.textOnAccent).toBe("#ffffff");
    expect(contrastRatio(tokens.light.textOnAccent, tokens.light.accent)).toBeGreaterThanOrEqual(
      AA_TEXT
    );
  });

  it("card é visualmente distinto do body no tema escuro", () => {
    expect(tokens.dark.card).not.toBe(tokens.dark.body);
    expect(tokens.dark.card).toBe("#18181b");
    expect(tokens.dark.body).toBe("#09090b");
  });
});
