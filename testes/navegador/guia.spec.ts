import AxeBuilder from "@axe-core/playwright";
import { expect, test as base, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

/** Qualquer erro de console, violação de CSP ou conexão externa derruba o teste. */
const test = base.extend<{ page: Page }>({
  page: async ({ page }, usar) => {
    const problemas: string[] = [];
    page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") problemas.push(m.text()); });
    page.on("pageerror", (e) => problemas.push(e.message));
    page.on("request", (r) => { if (!/^(http:\/\/localhost:4173|blob:)/.test(r.url())) problemas.push(`conexão externa: ${r.url()}`); });
    await usar(page);
    expect(problemas).toEqual([]);
  },
});

const ROTAS = ["", "trilha", "plataformas", "plataforma/upwork", "comparador", "oportunidades", "servicos", "servico/wazuh", "calculadora", "proposta", "modelos", "modelo/roe", "seguranca", "glossario", "faq", "busca?q=pentest", "sobre", "nada"];

for (const rota of ROTAS) {
  test(`#/${rota}: acessível e sem estouro lateral`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`./#/${rota}`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("footer .assinatura")).toHaveText("Be Safe Academy | Powered by Mariana BS");
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(sobra).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  });
}

test("filtra, favorita e lembra depois de recarregar", async ({ page }) => {
  await page.goto("./#/plataformas");
  await page.getByLabel("País").selectOption("Brasil");
  await page.getByLabel("Contratação").selectOption("recompensa");
  await expect(page.getByText("3 plataformas encontradas")).toBeVisible();
  await page.getByRole("button", { name: "Favoritar BugHunt" }).click();
  await page.reload();
  await expect(page.getByText("3 plataformas encontradas")).toBeVisible();
  await page.getByLabel("Só favoritas").check();
  await expect(page.getByText("1 plataforma encontrada")).toBeVisible();
  await page.getByRole("button", { name: "Favoritar BugHunt" }).click();
  await expect(page.getByText("Nenhuma favorita")).toBeVisible();
});

test("compara até quatro plataformas", async ({ page }) => {
  await page.goto("./#/comparador");
  for (const id of ["upwork", "arc", "toptal", "cobalt"]) await page.getByLabel(/Incluir plataforma/).selectOption(id);
  await expect(page.locator(".comparacao thead th")).toHaveCount(5);
  await expect(page.getByLabel(/Incluir plataforma/)).toBeDisabled();
  await page.getByRole("button", { name: "Tirar Toptal" }).click();
  await page.reload();
  await expect(page.locator(".comparacao thead th")).toHaveCount(4);
});

test("trilha guarda o progresso", async ({ page }) => {
  await page.goto("./#/trilha");
  await page.getByLabel(/Concluída: Identificar as/).check();
  await page.getByLabel("Listar dez problemas de TI que você já resolveu").check();
  await expect(page.getByText("1 de 15 etapas concluídas")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel(/Concluída: Identificar as/)).toBeChecked();
  await page.goto("./#/");
  await expect(page.getByText(/1 de 15 etapas concluídas/)).toBeVisible();
});

test("calculadora responde, converte moeda e acusa erro", async ({ page }) => {
  await page.goto("./#/calculadora");
  const valores: Record<string, string> = { remuneracao: "6.000", horasMes: "160", faturavel: "50", impostos: "10", comissao: "10", ferramentas: "300", infraestrutura: "100", reserva: "10", margem: "20", horasProjeto: "10", cambio: "5,5" };
  for (const [id, valor] of Object.entries(valores)) await page.locator(`#calc-${id}`).fill(valor);
  await expect(page.locator(".destaque")).toContainText(/R\$\s132,00/);
  await expect(page.locator(".destaque")).toContainText(/US\$\s24,00/);
  await expect(page.locator(".numeros")).toContainText(/R\$\s1\.320,00/);
  await page.getByRole("button", { name: "Usar o preço na proposta" }).click();
  await expect(page.getByLabel("Valor", { exact: true })).toHaveValue(/R\$\s1\.320,00 \(10 h estimadas\)/);
  await page.goBack();
  await page.locator("#calc-faturavel").fill("abc");
  await expect(page.locator("#erro-faturavel")).toContainText("de 1 a 100");
  await expect(page.locator(".saida")).toContainText("Corrija");
});

test("proposta: não executa HTML, copia, exporta PDF e guarda o rascunho", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./#/proposta?servico=wazuh");
  await expect(page.getByLabel("Descrição do serviço")).toHaveValue(/^Wazuh\. Instalar/);
  await expect(page.getByLabel("Limitações")).toHaveValue("");
  const ataque = `<img src=x onerror="document.title='invadido'">`;
  await page.getByLabel("Nome do cliente").fill(ataque);
  await expect(page.locator(".folha")).toContainText(ataque);
  await expect(page.locator(".folha img")).toHaveCount(0);
  expect(await page.title()).not.toBe("invadido");

  await page.getByLabel("Nome do cliente").fill("Padaria São João");
  await page.getByRole("button", { name: "Copiar" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Cliente: Padaria São João");

  const espera = page.waitForEvent("download");
  await page.getByRole("button", { name: "Baixar PDF" }).click();
  const arquivo = await espera;
  expect(arquivo.suggestedFilename()).toBe("proposta-comercial-padaria-sao-joao.pdf");
  expect((await readFile(await arquivo.path())).toString("latin1")).toContain("Padaria São João");

  await page.goto("./#/proposta");
  await page.reload();
  await expect(page.getByLabel("Nome do cliente")).toHaveValue("Padaria São João");
});

test("modelo editado fica salvo e pode ser restaurado", async ({ page }) => {
  page.on("dialog", (d) => void d.accept());
  await page.goto("./#/modelo/roe");
  await page.getByLabel("Texto do documento").fill("# Meu RoE");
  await page.reload();
  await expect(page.getByLabel("Texto do documento")).toHaveValue("# Meu RoE");
  await page.getByRole("button", { name: "Restaurar original" }).click();
  await expect(page.getByLabel("Texto do documento")).toHaveValue(/Rules of Engagement/);
});

test("busca global e avaliação de pedido", async ({ page }) => {
  await page.goto("./#/");
  await page.getByRole("searchbox", { name: "Buscar no guia" }).fill("wazuh");
  await page.keyboard.press("Enter");
  await expect(page.locator(".linhas li").first()).toContainText("Wazuh");
  await page.locator(".linhas a").first().click();
  await expect(page.locator("h1")).toHaveText("Wazuh");
  await expect(page.locator("h1")).toBeFocused();
  await page.goto("./#/seguranca");
  await page.getByLabel(/Pede acesso ou teste em sistema de outra pessoa/).check();
  await expect(page.locator(".veredito")).toContainText("Recuse este pedido");
});

test("no desktop o menu fica visível e sem botão", async ({ page, isMobile }) => {
  test.skip(isMobile, "no celular o menu é recolhido");
  await page.goto("./#/");
  await expect(page.locator("#menu")).toBeVisible();
  await expect(page.locator(".abrir-menu")).toBeHidden();
});

test("menu do celular abre, navega e fecha com Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "o menu fica sempre visível no desktop");
  await page.goto("./#/");
  const botao = page.getByRole("button", { name: "Menu" });
  expect((await page.locator(".logotipo img").boundingBox())!.width).toBe(36);
  await botao.click();
  // O menu começa abaixo da barra, cabe na tela e rola até a assinatura.
  const caixa = (await page.locator("#menu").boundingBox())!;
  expect(caixa.y).toBe(60);
  expect(caixa.y + caixa.height).toBeLessThanOrEqual(812);
  await page.locator("#menu .assinatura").scrollIntoViewIfNeeded();
  await expect(page.locator("#menu .assinatura")).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(page.locator("#menu")).toBeHidden();
  await botao.click();
  await page.getByRole("link", { name: "Glossário" }).click();
  await expect(page.locator("h1")).toHaveText("Glossário técnico");
  await expect(page.locator("#menu")).toBeHidden();
});

test("todo link externo é seguro e apagar dados limpa o navegador", async ({ page }) => {
  page.on("dialog", (d) => void d.accept());
  await page.goto("./#/plataformas");
  const ruins = await page.locator('a[href^="http"]').evaluateAll((links) => links.filter((a) => (a as HTMLAnchorElement).rel !== "noopener noreferrer" || (a as HTMLAnchorElement).target !== "_blank").length);
  expect(ruins).toBe(0);
  expect(await page.evaluate(() => localStorage.length)).toBeGreaterThan(0);
  await page.goto("./#/sobre");
  await page.getByRole("button", { name: /Apagar meus dados/ }).click();
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});
