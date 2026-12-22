import { urlSegura } from "./seguranca";

export type Filho = Node | string | number | null | undefined | false | Filho[];
type Valor = string | number | boolean | null | undefined | ((evento: Event) => void);
type Atributos = Record<string, Valor>;

const PROIBIDOS = new Set(["style", "srcdoc", "innerhtml", "outerhtml"]);

function anexar(pai: Element, filhos: Filho[]): void {
  for (const filho of filhos) {
    if (filho === null || filho === undefined || filho === false) continue;
    if (Array.isArray(filho)) anexar(pai, filho);
    else pai.append(filho instanceof Node ? filho : document.createTextNode(String(filho)));
  }
}

/**
 * Única forma de criar interface no projeto. Texto sempre vira nó de texto,
 * nunca HTML, então conteúdo digitado não tem como virar marcação.
 */
export function h<T extends keyof HTMLElementTagNameMap>(
  tag: T,
  atributos: Atributos = {},
  ...filhos: Filho[]
): HTMLElementTagNameMap[T] {
  const elemento = document.createElement(tag);
  for (const [nome, valor] of Object.entries(atributos)) {
    if (valor === null || valor === undefined || valor === false) continue;
    if (typeof valor === "function") {
      elemento.addEventListener(nome.replace(/^on/, ""), valor);
      continue;
    }
    if (/^on/i.test(nome) || PROIBIDOS.has(nome.toLowerCase())) throw new Error(`Atributo não permitido: ${nome}`);
    if (nome === "href") elemento.setAttribute("href", urlSegura(String(valor)));
    else elemento.setAttribute(nome, valor === true ? "" : String(valor));
  }
  anexar(elemento, filhos);
  return elemento;
}

export function trocarFilhos(pai: Element, ...filhos: Filho[]): void {
  pai.replaceChildren();
  anexar(pai, filhos);
}

/** Link para fora: abre em nova aba, sem acesso à janela de origem e sem Referer. */
export function linkExterno(url: string, texto: Filho, classe = ""): HTMLAnchorElement {
  return h(
    "a",
    { href: url, target: "_blank", rel: "noopener noreferrer", referrerpolicy: "no-referrer", class: classe || null },
    texto,
    h("span", { class: "so-leitor" }, " (abre em nova aba)"),
  );
}

let regiaoDeAviso: HTMLElement | null = null;
let relogio = 0;

export function avisar(texto: string): void {
  if (!regiaoDeAviso?.isConnected) {
    regiaoDeAviso = h("div", { class: "aviso-flutuante", role: "status", "aria-live": "polite" });
    document.body.append(regiaoDeAviso);
  }
  regiaoDeAviso.textContent = texto;
  regiaoDeAviso.dataset["visivel"] = "sim";
  window.clearTimeout(relogio);
  relogio = window.setTimeout(() => {
    if (regiaoDeAviso) delete regiaoDeAviso.dataset["visivel"];
  }, 3200);
}

export async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Sem permissão ou fora de HTTPS: usa a seleção do próprio navegador.
    const area = h("textarea", { class: "so-leitor", readonly: true, "aria-hidden": "true" });
    area.value = texto;
    document.body.append(area);
    area.select();
    const deuCerto = document.execCommand("copy");
    area.remove();
    return deuCerto;
  }
}

export function baixar(conteudo: BlobPart, nome: string, tipo: string): void {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const link = document.createElement("a");
  link.href = url;
  link.download = nome;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
