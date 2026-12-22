import { PLATAFORMAS } from "../dados/plataformas";
import { SERVICOS } from "../dados/servicos";
import { MODELOS } from "../dados/modelos";
import { TRILHA } from "../dados/trilha";
import { etapas } from "../estado";
import { h } from "../nucleo/dom";
import { icone, type NomeDeIcone } from "../nucleo/icones";

const caminho = (nome: NomeDeIcone, titulo: string, texto: string, href: string) =>
  h("a", { class: "caminho", href }, icone(nome), h("span", {}, h("strong", {}, titulo), h("span", {}, texto)));

export function inicio(): HTMLElement {
  const feitas = TRILHA.filter((e) => etapas.tem(e.id)).length;
  const proxima = TRILHA.find((e) => !etapas.tem(e.id));
  return h(
    "div", { class: "inicio" },
    h("section", { class: "abertura" },
      h("div", { class: "abertura-texto" },
        h("p", { class: "marca" }, "Be Safe Academy"),
        h("h1", { tabindex: -1 }, "Guia do Freela"),
        h("p", { class: "lide" }, "Seu guia independente para trabalhar como freelancer em TI e cibersegurança."),
        h("div", { class: "acoes" },
          h("a", { class: "botao principal", href: "#/trilha" }, feitas ? "Continuar a trilha" : "Começar do zero"),
          h("a", { class: "botao", href: "#/plataformas" }, "Ver plataformas"))),
      h("img", { src: "./pantera.webp", alt: "", width: 512, height: 512, class: "abertura-pantera" })),
    h("section", { "aria-labelledby": "t-caminhos" },
      h("h2", { id: "t-caminhos" }, "Do que você precisa agora?"),
      h("div", { class: "caminhos" },
        caminho("plataformas", "Encontrar onde trabalhar", `${PLATAFORMAS.length} plataformas com taxas, seleção e fonte de cada dado.`, "#/plataformas"),
        caminho("servicos", "Decidir o que oferecer", `${SERVICOS.length} serviços com entregáveis, limites e riscos.`, "#/servicos"),
        caminho("calculadora", "Saber quanto cobrar", "Calcule sua hora com imposto, comissão e tempo não pago.", "#/calculadora"),
        caminho("proposta", "Enviar uma proposta", "Preencha os campos e baixe o PDF.", "#/proposta"),
        caminho("modelos", "Formalizar o trabalho", `${MODELOS.length} modelos editáveis, do SOW ao termo de aceite.`, "#/modelos"),
        caminho("seguranca", "Checar se é golpe", "Marque os sinais de alerta e veja o que fazer.", "#/seguranca"))),
    h("section", { class: "andamento", "aria-labelledby": "t-andamento" },
      h("div", {},
        h("h2", { id: "t-andamento" }, "Meu Primeiro Freela"),
        h("p", {}, proxima ? `${feitas} de ${TRILHA.length} etapas concluídas. A próxima é: ${proxima.titulo.toLowerCase()}.` : "Você concluiu todas as etapas. Hora de rever seu preço.")),
      h("progress", { max: TRILHA.length, value: feitas, "aria-label": "Progresso na trilha" })),
    h("p", { class: "nota" }, "Este guia não contrata, não intermedeia e não recebe comissão. Nada do que você digita sai do seu navegador."),
  );
}
