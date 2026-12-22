import { CONFIANCA } from "../dados/rotulos";
import type { Fato, Plataforma } from "../dados/tipos";
import { comparadas, favoritas, MAXIMO_COMPARADAS } from "../estado";
import { avisar, baixar, copiar, h, linkExterno, type Filho } from "../nucleo/dom";
import { icone } from "../nucleo/icones";
import { gerarPdf } from "../nucleo/pdf";
import { nomeDeArquivo } from "../nucleo/seguranca";

export function cabecalho(titulo: string, texto?: Filho): HTMLElement {
  return h("header", { class: "cabecalho" }, h("h1", { tabindex: -1 }, titulo), texto ? h("p", { class: "lide" }, texto) : null);
}

export function lista(itens: Filho[], classe = "lista"): HTMLUListElement {
  return h("ul", { class: classe }, itens.map((i) => h("li", {}, i)));
}

let contador = 0;
export function campoSelecao<T extends string>(
  rotulo: string, opcoes: Record<T, string>, valor: T | "", aoMudar: (valor: T | "") => void, todas = "Todos",
): HTMLElement {
  const id = `campo-${++contador}`;
  const seletor = h(
    "select", { id, onchange: () => aoMudar(seletor.value as T | "") },
    h("option", { value: "" }, todas),
    (Object.entries(opcoes) as [T, string][]).map(([chave, texto]) => h("option", { value: chave }, texto)),
  );
  seletor.value = valor;
  return h("div", { class: "campo" }, h("label", { for: id }, rotulo), seletor);
}

export function campoTexto(rotulo: string, valor: string, aoMudar: (valor: string) => void, dica = ""): HTMLElement {
  const id = `campo-${++contador}`;
  const entrada = h("input", { id, type: "search", placeholder: dica || null, maxlength: 120, autocomplete: "off", oninput: () => aoMudar(entrada.value) });
  entrada.value = valor;
  return h("div", { class: "campo campo-largo" }, h("label", { for: id }, rotulo), entrada);
}

export function mostrarFato(fato: Fato): HTMLElement {
  return h(
    "div", { class: "fato" },
    h("p", {}, fato.texto),
    h("p", { class: "fato-origem" },
      h("span", { class: "selo", "data-confianca": fato.confianca }, CONFIANCA[fato.confianca]),
      fato.fonte ? linkExterno(fato.fonte, "Fonte oficial") : null),
  );
}

export function botaoFavorita(p: Plataforma, aoMudar?: () => void): HTMLButtonElement {
  const botao = h(
    "button",
    {
      type: "button", class: "botao-icone favorita", "aria-pressed": String(favoritas.tem(p.id)), "aria-label": `Favoritar ${p.nome}`,
      onclick: () => {
        const agora = favoritas.alternar(p.id);
        botao.setAttribute("aria-pressed", String(agora));
        avisar(agora ? `${p.nome} entrou nos favoritos.` : `${p.nome} saiu dos favoritos.`);
        aoMudar?.();
      },
    },
    icone("estrela"),
  );
  return botao;
}

export function botaoComparar(p: Plataforma): HTMLButtonElement {
  const rotulo = () => (comparadas.tem(p.id) ? "No comparador" : "Comparar");
  const botao = h(
    "button",
    {
      type: "button", class: "botao discreto", "aria-pressed": String(comparadas.tem(p.id)), "aria-label": `Comparar ${p.nome}`,
      onclick: () => {
        if (!comparadas.tem(p.id) && comparadas.lista().length >= MAXIMO_COMPARADAS) {
          avisar(`O comparador aceita até ${MAXIMO_COMPARADAS} plataformas. Tire uma antes.`);
          return;
        }
        const agora = comparadas.alternar(p.id);
        botao.setAttribute("aria-pressed", String(agora));
        botao.textContent = rotulo();
        avisar(agora ? `${p.nome} está no comparador.` : `${p.nome} saiu do comparador.`);
      },
    },
    rotulo(),
  );
  return botao;
}

/** Copiar, PDF e texto: as mesmas saídas para proposta e modelos. */
export function acoesDeDocumento(titulo: () => string, texto: () => string): HTMLElement {
  return h(
    "div", { class: "acoes" },
    h("button", {
      type: "button", class: "botao principal",
      onclick: () => {
        baixar(gerarPdf(texto(), titulo()), `${nomeDeArquivo(titulo())}.pdf`, "application/pdf");
        avisar("PDF gerado no seu navegador.");
      },
    }, icone("baixar"), "Baixar PDF"),
    h("button", {
      type: "button", class: "botao",
      onclick: () => void copiar(texto()).then((ok) => avisar(ok ? "Documento copiado." : "O navegador não deixou copiar. Selecione o texto e copie.")),
    }, icone("copiar"), "Copiar"),
    h("button", {
      type: "button", class: "botao",
      onclick: () => baixar(texto(), `${nomeDeArquivo(titulo())}.txt`, "text/plain;charset=utf-8"),
    }, "Baixar texto"),
  );
}

export function avisoJuridico(): HTMLElement {
  return h("p", { class: "nota" },
    h("strong", {}, "Peça revisão jurídica. "),
    "Este material é educacional. Contratos, autorizações e termos mudam conforme o serviço, o local e as partes; um profissional da advocacia precisa revisar antes do uso.");
}
