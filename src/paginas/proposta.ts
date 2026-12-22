import { SERVICOS } from "../dados/servicos";
import { apagar, gravar, ler, mapaDeTextos } from "../nucleo/armazenamento";
import { avisar, h, trocarFilhos } from "../nucleo/dom";
import { lerBlocos } from "../nucleo/documento";
import { CAMPOS, camposVazios, montarProposta, type Proposta } from "../nucleo/proposta";
import type { Rota } from "../nucleo/rota";
import { limparTexto } from "../nucleo/seguranca";
import { acoesDeDocumento, avisoJuridico, cabecalho } from "./comuns";

export function previa(texto: string): HTMLElement[] {
  return lerBlocos(texto).map((b) =>
    b.tipo === "titulo" ? h("p", { class: "doc-titulo" }, b.texto)
    : b.tipo === "secao" ? h("p", { class: "doc-secao" }, b.texto)
    : h("p", { class: `doc-${b.tipo}` }, b.texto));
}

export function proposta(rota: Rota): HTMLElement {
  const dados: Proposta = ler("proposta", {}, mapaDeTextos);
  const servico = SERVICOS.find((s) => s.id === rota.consulta.get("servico"));
  if (servico) {
    // Só completa o que está vazio: nunca passa por cima do que a pessoa escreveu.
    const sugestoes: Proposta = { servico: `${servico.nome}. ${servico.oQueE}`, escopo: servico.demandas.join("\n"), entregaveis: servico.entregaveis.join("\n") };
    for (const [campo, valor] of Object.entries(sugestoes)) if (!dados[campo]?.trim()) dados[campo] = valor;
    gravar("proposta", dados);
  }
  const folha = h("div", { class: "folha", role: "region", tabindex: 0, "aria-label": "Prévia da proposta" });
  const faltam = h("p", { class: "total", role: "status" });
  const formulario = h("form", { class: "formulario", "aria-label": "Campos da proposta", onsubmit: (e) => e.preventDefault() });

  const atualizar = () => {
    trocarFilhos(folha, previa(montarProposta(dados)));
    const vazios = camposVazios(dados);
    faltam.textContent = vazios.length === 0 ? "Todos os campos preenchidos. Releia antes de enviar." : `Falta preencher: ${vazios.map((c) => c.rotulo.toLowerCase()).join(", ")}.`;
  };
  const montar = () => trocarFilhos(formulario, CAMPOS.map((c) => {
    const atributos = { id: `prop-${c.id}`, maxlength: 5000, autocomplete: "off", "aria-describedby": `dica-${c.id}`, oninput: () => { dados[c.id] = limparTexto(entrada.value, 5000); gravar("proposta", dados); atualizar(); } };
    const entrada: HTMLInputElement | HTMLTextAreaElement = c.linhas === 1 ? h("input", { type: "text", ...atributos }) : h("textarea", { rows: c.linhas, ...atributos });
    entrada.value = dados[c.id] ?? "";
    return h("div", { class: "campo" }, h("label", { for: `prop-${c.id}` }, c.rotulo), entrada, h("p", { class: "ajuda", id: `dica-${c.id}` }, c.ajuda));
  }));
  montar();
  atualizar();

  return h("div", {},
    cabecalho("Gerador de proposta", "Preencha, confira a prévia e exporte. O rascunho fica salvo só neste navegador."),
    h("div", { class: "editor" }, formulario,
      h("div", { class: "editor-previa" },
        acoesDeDocumento(() => (dados["cliente"]?.trim() ? `Proposta comercial ${dados["cliente"].trim()}` : "Proposta comercial"), () => montarProposta(dados)),
        faltam, folha,
        h("button", {
          type: "button", class: "botao discreto",
          onclick: () => {
            if (!window.confirm("Apagar todos os campos desta proposta?")) return;
            for (const chave of Object.keys(dados)) delete dados[chave];
            apagar("proposta");
            montar();
            atualizar();
            avisar("Proposta apagada.");
          },
        }, "Apagar campos"))),
    avisoJuridico());
}
