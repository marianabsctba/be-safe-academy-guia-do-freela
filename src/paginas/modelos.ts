import { MODELOS } from "../dados/modelos";
import { apagar, gravar, ler } from "../nucleo/armazenamento";
import { avisar, h } from "../nucleo/dom";
import type { Rota } from "../nucleo/rota";
import { limparTexto } from "../nucleo/seguranca";
import { acoesDeDocumento, avisoJuridico, cabecalho } from "./comuns";

export function modelos(): HTMLElement {
  return h("div", {},
    cabecalho("Documentos e modelos", "Edite na própria página, copie ou baixe em PDF. Troque o que está entre colchetes."),
    h("ul", { class: "linhas" }, MODELOS.map((m) =>
      h("li", {}, h("a", { href: `#/modelo/${m.id}` }, h("strong", {}, m.nome), m.contratual ? h("span", { class: "nivel" }, "Pede revisão jurídica") : null, h("span", { class: "linha-texto" }, m.descricao))))),
    avisoJuridico());
}

export function modelo(rota: Rota): HTMLElement | null {
  const m = MODELOS.find((item) => item.id === rota.id);
  if (!m) return null;
  const chave = `modelo:${m.id}`;
  const area = h("textarea", { id: "texto-do-modelo", class: "documento", rows: 30, maxlength: 60_000, spellcheck: "true", oninput: () => gravar(chave, limparTexto(area.value, 60_000)) });
  area.value = ler(chave, m.texto, (v) => (typeof v === "string" ? limparTexto(v, 60_000) : null));
  return h("article", {},
    h("p", { class: "voltar" }, h("a", { href: "#/modelos" }, "Documentos e modelos")),
    cabecalho(m.nome, m.descricao),
    m.contratual ? avisoJuridico() : null,
    acoesDeDocumento(() => m.nome, () => limparTexto(area.value, 60_000)),
    m.id === "proposta-comercial" ? h("p", {}, "Prefere preencher por campos? Use o ", h("a", { href: "#/proposta" }, "gerador de proposta"), ".") : null,
    h("div", { class: "campo" }, h("label", { for: "texto-do-modelo" }, "Texto do documento"), area,
      h("p", { class: "ajuda" }, "No PDF, # vira título, ## vira seção, - vira item e [ ] vira caixa para marcar.")),
    h("button", {
      type: "button", class: "botao discreto",
      onclick: () => { if (window.confirm("Descartar suas alterações e voltar ao modelo original?")) { apagar(chave); area.value = m.texto; avisar("Modelo original restaurado."); } },
    }, "Restaurar original"));
}
