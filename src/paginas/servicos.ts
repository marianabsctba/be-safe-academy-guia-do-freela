import { ESPECIALIDADES, NIVEIS } from "../dados/rotulos";
import { SERVICOS } from "../dados/servicos";
import type { EspecialidadeId, Nivel, Servico } from "../dados/tipos";
import { gravar, ler } from "../nucleo/armazenamento";
import { h, trocarFilhos } from "../nucleo/dom";
import { filtrarServicos, type FiltroDeServicos } from "../nucleo/filtros";
import type { Rota } from "../nucleo/rota";
import { plural } from "../nucleo/texto";
import { cabecalho, campoSelecao, campoTexto, lista } from "./comuns";

const VAZIO: FiltroDeServicos = { texto: "", especialidade: "", nivel: "" };

function validar(valor: unknown): FiltroDeServicos | null {
  if (typeof valor !== "object" || valor === null) return null;
  const { especialidade, nivel } = valor as Record<string, unknown>;
  return {
    texto: "",
    especialidade: typeof especialidade === "string" && Object.hasOwn(ESPECIALIDADES, especialidade) ? (especialidade as EspecialidadeId) : "",
    nivel: typeof nivel === "string" && Object.hasOwn(NIVEIS, nivel) ? (nivel as Nivel) : "",
  };
}

const linhaDeServico = (s: Servico) =>
  h("li", {}, h("a", { href: `#/servico/${s.id}` },
    h("strong", {}, s.nome), h("span", { class: "nivel", "data-nivel": s.nivel }, NIVEIS[s.nivel]), h("span", { class: "linha-texto" }, s.oQueE)));

export function servicos(rota: Rota): HTMLElement {
  const pedido = validar(Object.fromEntries(rota.consulta));
  const filtro = rota.consulta.size && pedido ? pedido : ler("filtro-servicos", { ...VAZIO }, validar);
  const resultado = h("div", {});
  const total = h("p", { class: "total", role: "status" });
  const formulario = h("form", { class: "filtros", "aria-label": "Filtros de serviços", onsubmit: (e) => e.preventDefault() });
  const atualizar = () => {
    gravar("filtro-servicos", { ...filtro, texto: "" });
    const encontrados = filtrarServicos(SERVICOS, filtro);
    total.textContent = plural(encontrados.length, "serviço encontrado", "serviços encontrados");
    trocarFilhos(resultado, encontrados.length === 0
      ? h("p", { class: "vazio" }, "Nenhum serviço combina com esses filtros. Tire um deles.")
      : (Object.keys(ESPECIALIDADES) as EspecialidadeId[]).map((e) => {
        const grupo = encontrados.filter((s) => s.especialidade === e);
        return grupo.length ? h("section", {}, h("h2", {}, ESPECIALIDADES[e]), h("ul", { class: "linhas" }, grupo.map(linhaDeServico))) : null;
      }));
  };
  const montar = () => trocarFilhos(formulario,
    campoTexto("Buscar serviço ou ferramenta", filtro.texto, (v) => { filtro.texto = v; atualizar(); }, "Ex.: Wazuh, backup, API"),
    campoSelecao("Especialidade", ESPECIALIDADES, filtro.especialidade, (v) => { filtro.especialidade = v; atualizar(); }, "Todas"),
    campoSelecao("Experiência", NIVEIS, filtro.nivel, (v) => { filtro.nivel = v; atualizar(); }),
    h("div", { class: "filtros-fim" }, h("button", { type: "button", class: "botao discreto", onclick: () => { Object.assign(filtro, VAZIO); montar(); atualizar(); } }, "Limpar filtros")));
  montar();
  atualizar();
  return h("div", {}, cabecalho("Serviços que você pode oferecer", "Escolha pelo que você consegue entregar com segurança. Cada ficha traz limites, riscos e como provar competência."), formulario, total, resultado);
}

export function servico(rota: Rota): HTMLElement | null {
  const s = SERVICOS.find((item) => item.id === rota.id);
  if (!s) return null;
  const parecidos = SERVICOS.filter((o) => o.especialidade === s.especialidade && o.id !== s.id).slice(0, 4);
  const bloco = (titulo: string, conteudo: Node) => h("section", {}, h("h2", {}, titulo), conteudo);
  return h("article", { class: "leitura" },
    h("p", { class: "voltar" }, h("a", { href: "#/servicos" }, "Serviços"), " / ", h("a", { href: `#/servicos?especialidade=${s.especialidade}` }, ESPECIALIDADES[s.especialidade])),
    cabecalho(s.nome, s.oQueE),
    h("p", {}, "Experiência recomendada: ", h("span", { class: "nivel", "data-nivel": s.nivel }, NIVEIS[s.nivel])),
    h("div", { class: "duas-colunas" },
      bloco("Pré-requisitos técnicos", lista(s.preRequisitos)),
      bloco("Ferramentas", lista(s.ferramentas)),
      bloco("Exemplos de demandas", lista(s.demandas)),
      bloco("Entregáveis esperados", lista(s.entregaveis))),
    bloco("Limites de responsabilidade", h("p", {}, s.limites)),
    bloco("Riscos técnicos", h("p", { class: "nota" }, s.riscos)),
    bloco("Como demonstrar no portfólio", h("p", {}, s.portfolio)),
    h("div", { class: "acoes" }, h("a", { class: "botao principal", href: `#/proposta?servico=${s.id}` }, "Criar proposta deste serviço"), h("a", { class: "botao", href: "#/calculadora" }, "Calcular preço")),
    bloco("Na mesma especialidade", h("ul", { class: "linhas" }, parecidos.map(linhaDeServico))));
}
