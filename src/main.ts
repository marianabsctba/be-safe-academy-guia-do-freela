import "./estilo/base.css";
import "./estilo/paginas.css";
import { h, trocarFilhos } from "./nucleo/dom";
import { icone, type NomeDeIcone } from "./nucleo/icones";
import { lerRota, type Rota } from "./nucleo/rota";
import { busca, faq, glossario, naoEncontrada, sobre } from "./paginas/apoio";
import { calculadora } from "./paginas/calculadora";
import { comparador } from "./paginas/comparador";
import { inicio } from "./paginas/inicio";
import { modelo, modelos } from "./paginas/modelos";
import { oportunidades } from "./paginas/oportunidades";
import { plataforma, plataformas } from "./paginas/plataformas";
import { proposta } from "./paginas/proposta";
import { seguranca } from "./paginas/seguranca";
import { servico, servicos } from "./paginas/servicos";
import { trilha } from "./paginas/trilha";

const PAGINAS: Record<string, (rota: Rota) => HTMLElement | null> = {
  inicio, plataformas, plataforma, comparador, oportunidades, servicos, servico, trilha, calculadora, proposta, modelos, modelo, seguranca, glossario, faq, busca, sobre,
};
/** Páginas de detalhe acendem o item da lista a que pertencem. */
const PAI: Record<string, string> = { plataforma: "plataformas", servico: "servicos", modelo: "modelos" };

const MENU: [string, [string, NomeDeIcone, string][]][] = [
  ["Começar", [["inicio", "inicio", "Início"], ["trilha", "trilha", "Meu Primeiro Freela"]]],
  ["Encontrar trabalho", [["plataformas", "plataformas", "Plataformas"], ["comparador", "comparar", "Comparador"], ["oportunidades", "oportunidades", "Oportunidades"]]],
  ["Vender e entregar", [["servicos", "servicos", "Serviços"], ["calculadora", "calculadora", "Hora técnica"], ["proposta", "proposta", "Proposta"], ["modelos", "modelos", "Documentos"]]],
  ["Apoio", [["seguranca", "seguranca", "Segurança"], ["glossario", "glossario", "Glossário"], ["faq", "faq", "Perguntas"], ["sobre", "sobre", "Sobre e privacidade"]]],
];

const assinatura = (classe: string) => h("p", { class: `assinatura ${classe}` }, h("span", {}, "Be Safe Academy | Powered by "), h("b", {}, "Mariana BS"));

const principal = h("main", { id: "conteudo" });
const campoDeBusca = h("input", { type: "search", id: "busca-global", name: "q", placeholder: "Buscar no guia", maxlength: 120, autocomplete: "off" });
const itensDoMenu = MENU.flatMap(([, itens]) => itens).map(([pagina, nome, rotulo]) => ({
  pagina, elemento: h("a", { class: "menu-item", href: pagina === "inicio" ? "#/" : `#/${pagina}` }, icone(nome), rotulo),
}));
const menu = h("nav", { id: "menu", class: "menu", "aria-label": "Principal" },
  MENU.map(([grupo, itens]) => [
    h("p", { class: "menu-grupo" }, grupo),
    h("ul", {}, itens.map(([pagina]) => h("li", {}, itensDoMenu.find((i) => i.pagina === pagina)?.elemento))),
  ]),
  assinatura("assinatura-menu"));
const botaoMenu = h("button", { type: "button", class: "botao-icone abrir-menu", "aria-controls": "menu", "aria-expanded": "false", "aria-label": "Menu", onclick: () => alternarMenu() }, icone("menu"));

function alternarMenu(abrir = botaoMenu.getAttribute("aria-expanded") !== "true"): void {
  botaoMenu.setAttribute("aria-expanded", String(abrir));
  document.body.classList.toggle("menu-aberto", abrir);
  trocarFilhos(botaoMenu, icone(abrir ? "fechar" : "menu"));
  if (abrir) {
    itensDoMenu[0]?.elemento.focus({ preventScroll: true });
    menu.scrollTop = 0;
  }
}

trocarFilhos(document.getElementById("raiz") as HTMLElement,
  h("button", { type: "button", class: "pular", onclick: () => principal.querySelector<HTMLElement>("h1")?.focus() }, "Ir para o conteúdo"),
  h("header", { class: "barra-metal" },
    botaoMenu,
    h("a", { class: "logotipo", href: "#/", "aria-label": "Guia do Freela, início" }, h("img", { src: "./pantera.webp", alt: "", width: 36, height: 36 }), h("span", {}, "Guia do Freela")),
    h("form", {
      class: "busca", role: "search",
      onsubmit: (e) => { e.preventDefault(); location.hash = `#/busca?q=${encodeURIComponent(campoDeBusca.value.trim())}`; },
    }, h("label", { class: "so-leitor", for: "busca-global" }, "Buscar no guia"), campoDeBusca, h("button", { type: "submit", class: "botao-icone", "aria-label": "Buscar" }, icone("busca")))),
  h("div", { class: "corpo" }, menu, h("div", { class: "palco" }, principal, h("footer", { class: "rodape" }, assinatura("assinatura-centro")))));

function mostrar(primeira = false): void {
  const rota = lerRota(location.hash);
  const pagina = Object.hasOwn(PAGINAS, rota.pagina) ? PAGINAS[rota.pagina] : undefined;
  trocarFilhos(principal, pagina?.(rota) ?? naoEncontrada());
  const atual = PAI[rota.pagina] ?? rota.pagina;
  for (const { pagina: nome, elemento } of itensDoMenu) {
    if (nome === atual) elemento.setAttribute("aria-current", "page");
    else elemento.removeAttribute("aria-current");
  }
  campoDeBusca.value = rota.pagina === "busca" ? (rota.consulta.get("q") ?? "").slice(0, 120) : "";
  const titulo = principal.querySelector("h1");
  document.title = rota.pagina === "inicio" ? "Be Safe Academy: Guia do Freela" : `${titulo?.textContent ?? ""} | Guia do Freela`;
  if (primeira) return;
  alternarMenu(false);
  window.scrollTo(0, 0);
  titulo?.focus({ preventScroll: true });
}

window.addEventListener("hashchange", () => mostrar());
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("menu-aberto")) {
    alternarMenu(false);
    botaoMenu.focus();
  }
  const digitando = e.target instanceof HTMLElement && e.target.matches("input, textarea, select");
  if ((e.key === "/" && !digitando && !e.ctrlKey && !e.metaKey) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) {
    e.preventDefault();
    campoDeBusca.focus();
  }
});
mostrar(true);
