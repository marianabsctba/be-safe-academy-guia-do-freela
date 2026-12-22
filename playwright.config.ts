import { defineConfig } from "@playwright/test";

// No CI usa o Chromium do Playwright; na máquina local, o Chrome já instalado.
const canal = process.env["CI"] ? {} : { channel: "chrome" };

export default defineConfig({
  testDir: "testes/navegador",
  fullyParallel: true,
  workers: 4,
  timeout: 30_000,
  reporter: "line",
  use: { baseURL: "http://localhost:4173", locale: "pt-BR", ...canal },
  webServer: { command: "npm run preview", url: "http://localhost:4173", reuseExistingServer: !process.env["CI"] },
  projects: [
    { name: "desktop", use: { viewport: { width: 1366, height: 850 } } },
    { name: "celular", use: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true } },
  ],
});
