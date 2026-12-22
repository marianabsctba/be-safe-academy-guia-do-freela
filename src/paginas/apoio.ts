import { FAQ } from "../dados/faq";
import { GLOSSARIO } from "../dados/glossario";
import { recarregarEstado } from "../estado";
import { apagarTudo } from "../nucleo/armazenamento";
import { buscar } from "../nucleo/busca";
import { avisar, h, linkExterno, trocarFilhos } from "../nucleo/dom";
import type { Rota } from "../nucleo/rota";
import { normalizar, plural } from "../nucleo/texto";
import { cabecalho, campoTexto, lista } from "./comuns";

export const REPOSITORIO = "https://github.com/marianabsctba/be-safe-academy-guia-do-freela";

export function glossario(rota: Rota): HTMLElement {
  const resultado = h("div", {});
  const total = h("p", { class: "total", role: "status" });
  const filtrar = (texto: string) => {
    const alvo = normalizar(texto.trim());
    const termos = GLOSSARIO.filter((g) => normalizar(`${g.termo} ${g.definicao}`).includes(alvo));
    total.textContent = plural(termos.length, "termo", "termos");
    trocarFilhos(resultado, termos.length
      ? h("dl", { class: "glossario" }, termos.map((g) => h("div", {}, h("dt", {}, g.termo), h("dd", {}, g.definicao))))
      : h("p", { class: "vazio" }, "Termo não encontrado. Tente a sigla ou uma palavra da definição."));
  };
  const inicial = (rota.consulta.get("q") ?? "").slice(0, 120);
  filtrar(inicial);
  return h("div", {}, cabecalho("Glossário técnico", "Siglas e termos que aparecem em anúncios e contratos."), h("div", { class: "filtros" }, campoTexto("Buscar termo", inicial, filtrar)), total, resultado);
}

export function faq(): HTMLElement {
  return h("div", {}, cabecalho("Perguntas frequentes"),
    h("div", { class: "temas" }, FAQ.map((f) => h("details", {}, h("summary", {}, h("h2", { class: "h3" }, f.pergunta)), h("p", { class: "leitura" }, f.resposta)))));
}

export function busca(rota: Rota): HTMLElement {
  const texto = (rota.consulta.get("q") ?? "").slice(0, 120);
  const itens = buscar(texto);
  return h("div", {},
    cabecalho("Busca", texto ? `${plural(itens.length, "resultado", "resultados")} para “${texto}”.` : "Digite no campo do topo para procurar em todo o guia."),
    itens.length
      ? h("ul", { class: "linhas" }, itens.map((i) => h("li", {}, h("a", { href: i.href }, h("strong", {}, i.titulo), h("span", { class: "nivel" }, i.tipo), h("span", { class: "linha-texto" }, i.resumo)))))
      : texto ? h("p", { class: "vazio" }, "Nada encontrado. Tente menos palavras ou o nome de uma ferramenta.") : null);
}

export function sobre(): HTMLElement {
  return h("div", { class: "leitura" }, cabecalho("Sobre e privacidade", "Um guia educacional, gratuito e de código aberto."),
    h("section", {}, h("h2", {}, "O que este guia é"), h("p", {}, "Um agregador de referências. Não somos marketplace, não intermediamos contratação nem pagamento e não temos vínculo com as plataformas citadas."),
      h("p", {}, "As informações vêm das páginas oficiais na data indicada em cada ficha. O que não foi confirmado aparece como não verificado.")),
    h("section", {}, h("h2", {}, "Seus dados"), lista([
      "Sem cadastro, telemetria, analytics ou cookies de rastreamento.",
      "Favoritos, filtros, progresso, calculadora, proposta e modelos ficam no armazenamento local deste navegador.",
      "A política de segurança da página impede que ela faça conexões com outros servidores.",
      "Em computador compartilhado, apague os dados ao terminar.",
    ]),
      h("button", {
        type: "button", class: "botao",
        onclick: () => { if (window.confirm("Apagar favoritos, progresso, proposta, modelos editados e preferências deste navegador? Isso não pode ser desfeito.")) { apagarTudo(); recarregarEstado(); avisar("Dados apagados deste navegador."); } },
      }, "Apagar meus dados deste navegador")),
    h("section", {}, h("h2", {}, "Código e contribuição"), h("p", {}, "Encontrou algo desatualizado? ", linkExterno(REPOSITORIO, "Abra um aviso no repositório"), " com o link da fonte oficial.")));
}

export function naoEncontrada(): HTMLElement {
  return h("div", {}, cabecalho("Página não encontrada", "O endereço pode ter mudado."), h("a", { class: "botao principal", href: "#/" }, "Voltar ao início"));
}
