import { OPORTUNIDADES } from "../dados/oportunidades";
import { ESPECIALIDADES } from "../dados/rotulos";
import { h, linkExterno } from "../nucleo/dom";
import { icone } from "../nucleo/icones";
import { dataCurta } from "../nucleo/texto";
import { cabecalho } from "./comuns";

export function oportunidades(): HTMLElement {
  return h("div", {},
    cabecalho("Exemplos de oportunidades", "O que clientes já pediram e quanto anunciaram pagar."),
    h("p", { class: "nota" }, h("strong", {}, "São exemplos históricos. "), "Cada anúncio foi encontrado na data indicada e pode já estar fechado. O valor é o anunciado pelo cliente, não é promessa de remuneração nem referência de mercado."),
    h("div", { class: "grade" }, OPORTUNIDADES.map((o) =>
      h("article", { class: "cartao" },
        h("h2", { class: "h3" }, o.titulo),
        h("dl", { class: "resumo" },
          h("div", {}, h("dt", {}, "Anunciado"), h("dd", {}, o.remuneracao)),
          h("div", {}, h("dt", {}, "Encontrada em"), h("dd", {}, h("time", { datetime: o.encontradaEm }, dataCurta(o.encontradaEm)))),
          h("div", {}, h("dt", {}, "Área"), h("dd", {}, o.especialidades.map((e) => ESPECIALIDADES[e]).join(", ")))),
        o.link === "bloqueado" ? h("p", { class: "nota-curta" }, `A ${o.plataforma} recusa verificação automática, então não confirmamos se o anúncio continua no ar.`) : null,
        linkExterno(o.url, [`Ver anúncio na ${o.plataforma}`, icone("externo")], "link-site")))),
    h("section", { class: "leitura" }, h("h2", {}, "Como ler um anúncio"),
      h("ul", { class: "lista" },
        h("li", {}, "Separe o que é exigência do que é desejo. Você não precisa atender a tudo, mas precisa atender ao principal."),
        h("li", {}, "Faixa larga de preço costuma significar escopo indefinido. Pergunte antes de propor."),
        h("li", {}, "Compare com o seu mínimo na ", h("a", { href: "#/calculadora" }, "calculadora"), " já com a taxa da plataforma."),
        h("li", {}, "Passe o pedido pela ", h("a", { href: "#/seguranca" }, "verificação de sinais de alerta"), "."))));
}
