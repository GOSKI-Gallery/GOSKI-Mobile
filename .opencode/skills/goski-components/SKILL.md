---
name: goski-components
description: How to create and style UI components for GOSKI Mobile. NativeWind classes, theme support, and component patterns.
---

## Styling
- Framework: NativeWind (Tailwind CSS for React Native)
- Config: `tailwind.config.js` (tokens semânticos → CSS vars, `darkMode: "class"`)
- Custom radii via `theme.extend.borderRadius` — xl=16px, 2xl=24px
- Custom font: `font-krona` (KronaOne-Regular) for logo/title

## Tokens de cor (fonte da verdade: `lib/tokens.js`)

**Use sempre os tokens semânticos.** Cada token tem par light/dark e resolve
sozinho — não existe `bg-white dark:bg-zinc-900` para manter em sincronia.

| Classe | Uso |
|--------|-----|
| `bg-neutral-body` | fundo da página (`#fafafa` / `#09090b`) |
| `bg-neutral-surface` | superfície (modais, abas) |
| `bg-neutral-card` | card (`#ffffff` / `#18181b`) |
| `bg-neutral-header` | header |
| `bg-neutral-input` | campo de input |
| `text-neutral-textPrimary` | texto principal |
| `text-neutral-textSecondary` | texto secundário |
| `text-neutral-textMuted` | texto terciário / labels |
| `text-neutral-textOnAccent` | texto sobre fundo accent |
| `border-neutral-border` | borda global (inputs, divisores, header) |
| `border-neutral-borderCard` | borda de card / painel |
| `bg-accent` / `active:bg-accent-active` | fundo accent (`#6B2FA0`) |
| `text-accent-text` | accent usado como **texto** (`#6B2FA0` / `#B08BD9`) |
| `text-accent-on` | texto sobre fundo accent (branco) |

Regras:
- **Nunca** hardcodear cor sem par dark. A paleta `zinc-*` só para valores
  independentes de tema (placeholder de imagem, esqueleto).
- **Nunca** combinar accent com `text-neutral-textPrimary`: sobre `#6B2FA0` o
  texto é sempre branco (`text-accent-on`).
- **A cor do texto vai no `<Text>`**, não só no container. O React Native não
  herda `color` de um `View` para o `Text` filho — um botão `bg-accent` com
  `text-accent-on` só no container sai **preto sobre roxo** (2.5:1).
- **Nunca** usar `dark:bg-zinc-950` para card no dark — use `bg-neutral-card`
  (`#18181b`). `zinc-950` é igual ao body e o card fica chapado.
- **Nunca** usar modificador de opacidade (`bg-zinc-900/70`, `ring-red-500/20`):
  o preset nativo desliga `*Opacity` e o RN não parseia `rgb(r g b / a)`.
- **Nunca** usar `box-shadow` (`shadow-sm`, `shadow-2xl`): o RN não tem
  box-shadow. Para elevação use `useThemeShadow("button" | "dropdown")` de
  `lib/theme.ts` (halo claro no dark).
- **Nunca** deixar texto estourar a largura da tela: o headline
  "expressões do mundo." a `text-4xl` passa de 390px — use `flex-wrap` na
  linha do título.

## Tema
- O estado vive em `states/useThemeStore.ts` (`isDark`, `hydrated`,
  `preference`, `setTheme`, `toggleTheme`).
- Para cores que precisam de valor em runtime (ícone SVG, `placeholderTextColor`,
  `tintColor`), use `useTheme()` de `lib/theme.ts`.
- Para cor de superfície/texto, prefira sempre a classe semântica.
- O ícone do toggle representa a **ação**: sol no dark (vai para claro), lua
  no light (vai para escuro). O texto é "Tema claro"/"Tema escuro".

## Border radius
| Class | Value | Where to use |
|-------|-------|-------------|
| `rounded` | 4px | skeleton lines |
| `rounded-lg` | 8px | small badges |
| `rounded-xl` | 16px | buttons, inputs, upload area, card inner elements |
| `rounded-2xl` | 24px | main cards, modal containers |
| `rounded-full` | 50% | avatars, user photos |

## Botões
Use `components/ui/PrimaryButton.tsx` (espelha `<x-ui.button />` do Web):

```tsx
<PrimaryButton title="Entrar" onPress={onPress} loading={loading} />
<PrimaryButton title="Cancelar" variant="outline" size="sm" />
```

Variants: `primary` (accent + sombra), `secondary`, `danger`, `ghost`,
`outline`. Sizes: `sm` (min-h-11), `md` (min-h-12), `lg` (min-h-14).

## Interação
- Alvo de toque mínimo **44×44px** (`w-11 h-11`).
- Press: `active:scale-[0.96]` + `transition-transform`. Não existe hover em toque.
- Acessibilidade: `accessibilityRole`, `accessibilityLabel` e
  `accessibilityState` em todo controle interativo.

## Component patterns
- Ícones: `../ui/Icons` (SVG). A cor padrão já vem do tema; passe `color`
  apenas para override.
- Modais: `react-native-modal` com `useNativeDriver`.
- Alertas: `useAlertStore` de `../../states/useAlertStore` (não React Native Alert).
- Header: é irmão do conteúdo dentro do `ScreenWrapper` (não `absolute`) —
  não use magic number para compensá-lo.

## Testes visuais
- `npm run test:visual` sobe o **app real** via Expo Web
  (`expo export --platform web` → `scripts/serve-web.mjs`) e compara com as
  baselines em `tests/visual/__screenshots__/`.
- Para regenerar baselines: `npx playwright test tests/visual/ --update-snapshots`.
- O export web precisa do passo `scripts/prepare-web-export.mjs` (marca os
  scripts como `type="module"`): sem ele o bundle quebra em
  `import.meta` e a página fica em branco.
- O `webServer` do Playwright injeta placeholders de `EXPO_PUBLIC_SUPABASE_*`
  quando não há credenciais — sem elas o app não renderiza.
