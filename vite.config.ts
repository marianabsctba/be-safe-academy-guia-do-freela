import { defineConfig } from "vitest/config";

/**
 * A política entra só no build: o servidor de desenvolvimento do Vite precisa
 * de estilos inline e de WebSocket, que a versão publicada não usa.
 */
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "require-trusted-types-for 'script'",
].join("; ");

export default defineConfig({
  // Caminhos relativos: funciona em qualquer subpasta do GitHub Pages.
  base: "./",
  build: { target: "es2022", assetsInlineLimit: 0, modulePreload: { polyfill: false } },
  plugins: [
    {
      name: "politica-de-seguranca",
      apply: "build",
      transformIndexHtml: () => [
        { tag: "meta", attrs: { "http-equiv": "Content-Security-Policy", content: CSP }, injectTo: "head-prepend" },
      ],
    },
  ],
  test: { environment: "jsdom", include: ["testes/unidade/**/*.test.ts"] },
});
