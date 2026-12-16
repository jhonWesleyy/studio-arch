import { defineConfig, devices } from "@playwright/test";

// Ponta a ponta e acessibilidade (IM07-07, IM07-53). Testes em tests/ (D14), contra o build de
// produção servido por next start: o que é testado é o que vai para o ar. Suíte inteira no Chromium
// (headless shell); os testes de foco sob o cabeçalho também no WebKit (IM07-58), motor do Safari,
// onde o scroll-padding no foco não tem garantia documentada. Safari real na Etapa 09. Sem novas
// tentativas: a prova da navegação no cliente (IM07-54) não pode passar "na segunda".
const PORT = 3100;

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "off",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
      testMatch: "**/foco-cabecalho.spec.ts",
    },
  ],
  webServer: {
    command: `pnpm build && pnpm start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: "ignore",
    stderr: "pipe",
  },
});
