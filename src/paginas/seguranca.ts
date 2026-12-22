import { avaliarSinais, SINAIS, TEMAS, type Veredito } from "../dados/seguranca";
import { h, trocarFilhos } from "../nucleo/dom";
import { cabecalho, lista } from "./comuns";

const VEREDITOS: Record<Veredito, [string, string]> = {
  "sem-sinais": ["Nenhum sinal marcado", "Isso não garante que o pedido é legítimo. Confirme a identidade do cliente e mantenha tudo na plataforma."],
  cautela: ["Pare e confirme", "Resolva cada ponto marcado por escrito antes de aceitar, enviar documento ou abrir arquivo."],
  recuse: ["Recuse este pedido", "Encerre a conversa, guarde as mensagens e denuncie à plataforma. Se já abriu arquivo ou passou senha, troque as credenciais em outro equipamento."],
};

export function seguranca(): HTMLElement {
  const marcados = new Set<string>();
  const resultado = h("div", { class: "veredito", role: "status" });
  const atualizar = () => {
    const veredito = avaliarSinais([...marcados]);
    resultado.dataset["veredito"] = veredito;
    trocarFilhos(resultado, h("strong", {}, VEREDITOS[veredito][0]), h("p", {}, VEREDITOS[veredito][1]));
  };
  atualizar();
  return h("div", {},
    cabecalho("Não Transforme Seu Freela em um Incidente", "Quem trabalha com acesso ao ambiente dos outros também é alvo. Proteja você, o cliente e o próximo cliente."),
    h("section", { class: "avaliador", "aria-labelledby": "t-avaliador" },
      h("div", {}, h("h2", { id: "t-avaliador" }, "Este pedido é confiável?"), h("p", {}, "Marque o que aparece na conversa. Nada é salvo."),
        h("ul", { class: "tarefas" }, SINAIS.map((s) => {
          const caixa = h("input", { type: "checkbox", id: `sinal-${s.id}`, onchange: () => { if (caixa.checked) marcados.add(s.id); else marcados.delete(s.id); atualizar(); } });
          return h("li", {}, h("label", { class: "marcador", for: `sinal-${s.id}` }, caixa, s.texto));
        }))),
      resultado),
    h("div", { class: "temas" }, TEMAS.map((t) =>
      h("details", {}, h("summary", {}, h("h2", { class: "h3" }, t.titulo)),
        h("div", { class: "leitura" }, h("p", {}, t.texto),
          t.sinais ? [h("h3", {}, "Sinais"), lista(t.sinais)] : null,
          h("h3", {}, "O que fazer"), lista(t.acoes))))),
    h("p", { class: "nota" }, "Este guia não ensina procedimento ofensivo contra ambiente real. Teste de segurança só com ",
      h("a", { href: "#/modelo/autorizacao-testes" }, "autorização assinada"), " e ", h("a", { href: "#/modelo/roe" }, "regras de engajamento"), "."));
}
