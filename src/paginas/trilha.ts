import { TRILHA } from "../dados/trilha";
import { etapas, tarefas } from "../estado";
import { h, trocarFilhos } from "../nucleo/dom";
import { cabecalho } from "./comuns";

export function trilha(): HTMLElement {
  const barra = h("progress", { max: TRILHA.length, value: 0, "aria-label": "Etapas concluídas" });
  const texto = h("p", { role: "status" });
  const itens = h("ol", { class: "trilha" });

  const medir = () => {
    const feitas = TRILHA.filter((e) => etapas.tem(e.id)).length;
    barra.value = feitas;
    texto.textContent = feitas === TRILHA.length ? "Todas as 15 etapas concluídas." : `${feitas} de ${TRILHA.length} etapas concluídas`;
  };

  const desenhar = () => {
    const proxima = TRILHA.find((e) => !etapas.tem(e.id))?.id;
    trocarFilhos(itens, TRILHA.map((e, i) => {
      const cartao = h("li", { "data-feita": etapas.tem(e.id) ? "sim" : null });
      const conclusao = h("input", {
        type: "checkbox", id: `etapa-${e.id}`,
        onchange: () => {
          etapas.alternar(e.id);
          if (conclusao.checked) cartao.dataset["feita"] = "sim";
          else delete cartao.dataset["feita"];
          medir();
        },
      });
      conclusao.checked = etapas.tem(e.id);
      cartao.append(
        h("details", { open: e.id === proxima },
          h("summary", {}, h("span", { class: "passo", "aria-hidden": "true" }, i + 1), h("h2", { class: "h3" }, e.titulo)),
          h("div", { class: "trilha-corpo" },
            h("p", {}, e.resumo),
            h("ul", { class: "tarefas" }, e.tarefas.map((t, n) => {
              const id = `${e.id}-${n}`;
              const caixa = h("input", { type: "checkbox", id: `tarefa-${id}`, onchange: () => tarefas.alternar(id) });
              caixa.checked = tarefas.tem(id);
              return h("li", {}, h("label", { class: "marcador", for: `tarefa-${id}` }, caixa, t));
            })),
            e.atalhos.length ? h("div", { class: "acoes" }, e.atalhos.map((a) => h("a", { class: "botao", href: a.href }, a.rotulo))) : null)),
        h("label", { class: "marcador concluir", for: `etapa-${e.id}` }, conclusao, h("span", {}, "Concluída", h("span", { class: "so-leitor" }, `: ${e.titulo}`))));
      return cartao;
    }));
    medir();
  };
  desenhar();

  return h("div", {},
    cabecalho("Meu Primeiro Freela", "Quinze etapas, do que você já sabe até a carteira de clientes. Marque no seu ritmo; o progresso fica neste navegador."),
    h("div", { class: "andamento" }, texto, barra),
    itens,
    h("button", {
      type: "button", class: "botao discreto",
      onclick: () => { if (window.confirm("Desmarcar todas as etapas e tarefas da trilha?")) { etapas.limpar(); tarefas.limpar(); desenhar(); } },
    }, "Recomeçar a trilha"));
}
