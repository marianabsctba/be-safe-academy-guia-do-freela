import { PLATAFORMAS } from "../dados/plataformas";
import { NIVEIS } from "../dados/rotulos";
import type { Plataforma } from "../dados/tipos";
import { comparadas, MAXIMO_COMPARADAS } from "../estado";
import { avisar, h, linkExterno, trocarFilhos } from "../nucleo/dom";
import { dataCurta } from "../nucleo/texto";
import { cabecalho, lista, mostrarFato } from "./comuns";

const LINHAS: [string, (p: Plataforma) => Node][] = [
  ["Especialidades", (p) => mostrarFato(p.especialidadesDetalhe)],
  ["Perfil recomendado", (p) => h("p", {}, p.perfil)],
  ["Nível", (p) => h("p", {}, p.niveis.map((n) => NIVEIS[n]).join(", "))],
  ["Idiomas", (p) => mostrarFato(p.idiomasDetalhe)],
  ["Contratação", (p) => mostrarFato(p.contratacao)],
  ["Remuneração", (p) => mostrarFato(p.remuneracao)],
  ["Processo seletivo", (p) => mostrarFato(p.selecao)],
  ["Taxas", (p) => mostrarFato(p.taxas)],
  ["Remoto ou presencial", (p) => mostrarFato(p.atuacaoDetalhe)],
  ["Brasileiros são aceitos?", (p) => mostrarFato(p.elegibilidadeBrasil)],
  ["Vantagens", (p) => lista(p.vantagens)],
  ["Limitações", (p) => lista(p.limitacoes)],
  ["Verificado em", (p) => h("p", {}, dataCurta(p.verificadoEm))],
  ["Site", (p) => linkExterno(p.url, "Abrir")],
];

export function comparador(): HTMLElement {
  const area = h("div", {});
  const desenhar = () => {
    const escolhidas = comparadas.lista().map((id) => PLATAFORMAS.find((p) => p.id === id)).filter((p): p is Plataforma => !!p).slice(0, MAXIMO_COMPARADAS);
    const cheia = escolhidas.length >= MAXIMO_COMPARADAS;
    const seletor = h("select", {
      id: "incluir", disabled: cheia,
      onchange: () => {
        if (!seletor.value) return;
        comparadas.alternar(seletor.value);
        desenhar();
        document.getElementById("incluir")?.focus();
      },
    }, h("option", { value: "" }, cheia ? "Limite atingido" : "Escolha uma plataforma"),
      PLATAFORMAS.filter((p) => !comparadas.tem(p.id)).map((p) => h("option", { value: p.id }, p.nome)));

    trocarFilhos(area,
      h("div", { class: "filtros" },
        h("div", { class: "campo campo-largo" }, h("label", { for: "incluir" }, `Incluir plataforma (${escolhidas.length} de ${MAXIMO_COMPARADAS})`), seletor),
        escolhidas.length ? h("div", { class: "filtros-fim" }, h("button", { type: "button", class: "botao discreto", onclick: () => { comparadas.limpar(); desenhar(); avisar("Comparador limpo."); } }, "Limpar")) : null),
      escolhidas.length === 0
        ? h("p", { class: "vazio" }, "Escolha duas ou mais plataformas para ver as diferenças lado a lado.")
        : h("div", { class: "rolagem", tabindex: 0, role: "region", "aria-label": "Tabela de comparação" },
          h("table", { class: "comparacao" },
            h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Critério"), escolhidas.map((p) =>
              h("th", { scope: "col" }, h("a", { href: `#/plataforma/${p.id}` }, p.nome),
                h("button", { type: "button", class: "botao discreto", "aria-label": `Tirar ${p.nome}`, onclick: () => { comparadas.alternar(p.id); desenhar(); } }, "Tirar"))))),
            h("tbody", {}, LINHAS.map(([rotulo, celula]) => h("tr", {}, h("th", { scope: "row" }, rotulo), escolhidas.map((p) => h("td", {}, celula(p)))))))));
  };
  desenhar();
  return h("div", {}, cabecalho("Comparador de plataformas", "Coloque até quatro lado a lado. A escolha fica salva neste navegador."), area);
}
