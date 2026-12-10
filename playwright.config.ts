import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PLAYWRIGHT_PORT ?? 8080);
const BASE_URL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

/**
 * Testes visuais do GOSKI Mobile.
 *
 * Rodam contra o **app real** servido via Expo Web (`expo export --platform
 * web`), e não contra réplicas HTML. As réplicas divergiram do código real e
 * os testes "dark" acabavam renderizando light (o `beforeEach` era registrado
 * dentro do loop, então o último tema vencia para todos).
 *
 * Requisitos do bundle:
 *  - o tema é semeado em `localStorage.theme` (chave definida no
 *    DESIGN_SYSTEM §5 e usada pelo `useThemeStore`);
 *  - o bundle web é um SPA: rotas são resolvidas no cliente.
 */
export default defineConfig({
  testDir: './tests/visual',
  testMatch: '**/*.visual.ts',
  timeout: 60_000,
  expect: {
    toHaveScreenshot: {
      maxDiffPixels: 100,
      maxDiffPixelRatio: 0.01,
      threshold: 0.2,
      animations: 'disabled',
    },
  },
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: BASE_URL,
    // os device descriptors do iPhone/iPad apontam para webkit; o CI instala
    // só chromium, então fixamos o browser em todos os projetos.
    browserName: 'chromium',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    {
      name: 'mobile',
      use: { ...devices['iPhone 13'], viewport: { width: 390, height: 844 } },
    },
    {
      name: 'tablet',
      use: { ...devices['iPad (gen 7)'], viewport: { width: 768, height: 1024 } },
    },
  ],
  webServer: {
    command: `npm run build:web && node scripts/serve-web.mjs .playwright-web ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
    stdout: 'pipe',
    stderr: 'pipe',
    // O bundle web é construído com as variáveis do Supabase embutidas. Sem
    // credenciais o app nem renderiza a tela de login, então usamos valores
    // de placeholder — nenhum request de rede é feito (não há sessão
    // armazenada) e as telas testadas são as reais.
    env: {
      EXPO_PUBLIC_SUPABASE_URL:
        process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co',
      EXPO_PUBLIC_SUPABASE_ANON_KEY:
        process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-anon-key',
    },
  },
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
});
