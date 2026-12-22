import { BUSCAS_PRONTAS, PLATAFORMAS } from "../dados/plataformas";
import { ATUACOES, CATEGORIAS, ESPECIALIDADES, IDIOMAS, MODALIDADES, NIVEIS } from "../dados/rotulos";
import type { CategoriaId, Plataforma } from "../dados/tipos";
import { favoritas } from "../estado";
import { gravar, ler } from "../nucleo/armazenamento";
import { h, linkExterno, trocarFilhos } from "../nucleo/dom";
import { FILTRO_VAZIO, filtrarPlataformas, type FiltroDePlataformas } from "../nucleo/filtros";
import { icone } from "../nucleo/icones";
import type { Rota } from "../nucleo/rota";
import { dataCurta, plural } from "../nucleo/texto";
import { botaoComparar, botaoFavorita, cabecalho, campoSelecao, campoTexto, lista, mostrarFato } from "./comuns";

const PAISES = { Brasil: "Brasil", Internacional: "Internacional" } as const;
const OPCOES: Partial<Record<keyof FiltroDePlataformas, object>> = {
  categoria: CATEGORIAS, especialidade: ESPECIALIDADES, nivel: NIVEIS, pais: PAISES, idioma: IDIOMAS, modalidade: MODALIDADES, atuacao: ATUACOES,
};

function validarFiltro(valor: unknown): FiltroDePlataformas | null {
  if (typeof valor !== "object" || valor === null) return null;
  const salvo = valor as Record<string, unknown>;
  const limpo: Record<string, unknown> = { ...FILTRO_VAZIO, soFavoritas: salvo["soFavoritas"] === true };
  for (const [chave, opcoes] of Object.entries(OPCOES)) {
    const escolha = salvo[chave];
    if (typeof escolha === "string" && Object.hasOwn(opcoes, escolha)) limpo[chave] = escolha;
  }
  return limpo as unknown as FiltroDePlataformas;
}

function avisoDeLink(p: { link: Plataforma["link"] }): HTMLElement | null {
  return p.link === "bloqueado"
    ? h("p", { class: "nota-curta" }, "O site recusa verificação automática. Confira o endereço ao abrir.")
    : null;
}

function cartao(p: Plataforma, aoMudar: () => void): HTMLElement {
  return h(
    "article", { class: "cartao" },
    h("div", { class: "cartao-topo" }, h("h3", {}, h("a", { href: `#/plataforma/${p.id}` }, p.nome)), botaoFavorita(p, aoMudar)),
    h("p", {}, p.descricao),
    h("dl", { class: "resumo" },
      h("div", {}, h("dt", {}, "Nível"), h("dd", {}, p.niveis.map((n) => NIVEIS[n]).join(", "))),
      h("div", {}, h("dt", {}, "Contrato"), h("dd", {}, p.modalidades.map((m) => MODALIDADES[m]).join(", "))),
      h("div", {}, h("dt", {}, "Taxas"), h("dd", {}, p.taxas.confianca === "nao-verificado" ? "Não verificado" : p.taxas.texto))),
    h("div", { class: "acoes" },
      h("a", { class: "botao", href: `#/plataforma/${p.id}`, "aria-label": `Ver detalhes de ${p.nome}` }, "Detalhes"),
      botaoComparar(p),
      linkExterno(p.url, ["Site oficial", icone("externo")], "link-site")),
  );
}

export function plataformas(rota: Rota): HTMLElement {
  const filtro = ler("filtro-plataformas", { ...FILTRO_VAZIO }, validarFiltro);
  const categoriaPedida = rota.consulta.get("categoria");
  if (categoriaPedida && Object.hasOwn(CATEGORIAS, categoriaPedida)) filtro.categoria = categoriaPedida as CategoriaId;

  const resultado = h("div", { class: "resultado" });
  const total = h("p", { class: "total", role: "status" });
  const formulario = h("form", { class: "filtros", "aria-label": "Filtros de plataformas", onsubmit: (e) => e.preventDefault() });

  const atualizar = () => {
    gravar("filtro-plataformas", { ...filtro, texto: "" });
    const encontradas = filtrarPlataformas(PLATAFORMAS, filtro, (id) => favoritas.tem(id));
    total.textContent = plural(encontradas.length, "plataforma encontrada", "plataformas encontradas");
    if (encontradas.length === 0) {
      trocarFilhos(resultado, h("p", { class: "vazio" }, filtro.soFavoritas
        ? "Nenhuma favorita com esses filtros. Use a estrela para guardar plataformas."
        : "Nenhuma plataforma combina com todos os filtros. Tire um deles."));
      return;
    }
    if (filtro.categoria) {
      trocarFilhos(resultado, h("h2", {}, CATEGORIAS[filtro.categoria]), h("div", { class: "grade" }, encontradas.map((p) => cartao(p, aoFavoritar))));
      return;
    }
    // Uma plataforma pode estar em mais de uma categoria, como na lista original.
    trocarFilhos(resultado, (Object.keys(CATEGORIAS) as CategoriaId[]).map((categoria) => {
      const grupo = encontradas.filter((p) => p.categorias.includes(categoria));
      return grupo.length ? [h("h2", {}, CATEGORIAS[categoria]), h("div", { class: "grade" }, grupo.map((p) => cartao(p, aoFavoritar)))] : null;
    }));
  };
  const aoFavoritar = () => { if (filtro.soFavoritas) atualizar(); };

  const montarFiltros = () => {
    const caixa = h("input", { type: "checkbox", id: "so-favoritas", onchange: () => { filtro.soFavoritas = caixa.checked; atualizar(); } });
    caixa.checked = filtro.soFavoritas;
    const mudar = <C extends keyof FiltroDePlataformas>(campo: C) => (valor: FiltroDePlataformas[C]) => { filtro[campo] = valor; atualizar(); };
    trocarFilhos(formulario,
      campoTexto("Buscar no diretório", filtro.texto, mudar("texto"), "Nome, área ou perfil"),
      campoSelecao("Categoria", CATEGORIAS, filtro.categoria, mudar("categoria"), "Todas"),
      campoSelecao("Especialidade", ESPECIALIDADES, filtro.especialidade, mudar("especialidade"), "Todas"),
      campoSelecao("Experiência", NIVEIS, filtro.nivel, mudar("nivel")),
      campoSelecao("País", PAISES, filtro.pais, mudar("pais")),
      campoSelecao("Idioma", IDIOMAS, filtro.idioma, mudar("idioma")),
      campoSelecao("Contratação", MODALIDADES, filtro.modalidade, mudar("modalidade"), "Todas"),
      campoSelecao("Atuação", ATUACOES, filtro.atuacao, mudar("atuacao"), "Todas"),
      h("div", { class: "filtros-fim" },
        h("label", { class: "marcador", for: "so-favoritas" }, caixa, "Só favoritas"),
        h("button", { type: "button", class: "botao discreto", onclick: () => { Object.assign(filtro, FILTRO_VAZIO); montarFiltros(); atualizar(); } }, "Limpar filtros")),
    );
  };
  montarFiltros();
  atualizar();

  return h("div", {},
    cabecalho("Plataformas", "Perfil e nível são recomendação do guia. O restante traz a fonte oficial e a data; o que não deu para confirmar está sinalizado."),
    formulario, total, resultado,
    h("section", { "aria-labelledby": "t-buscas" },
      h("h2", { id: "t-buscas" }, "Buscas especializadas"),
      h("div", { class: "grade" }, BUSCAS_PRONTAS.map((b) =>
        h("article", { class: "cartao" }, h("h3", {}, b.nome), h("p", {}, b.descricao), avisoDeLink(b), linkExterno(b.url, ["Abrir busca", icone("externo")], "link-site"))))));
}

const linha = (rotulo: string, conteudo: Node) => h("div", { class: "ficha-linha" }, h("dt", {}, rotulo), h("dd", {}, conteudo));

export function plataforma(rota: Rota): HTMLElement | null {
  const p = PLATAFORMAS.find((item) => item.id === rota.id);
  if (!p) return null;
  const editorial = (texto: string) => h("div", { class: "fato" }, h("p", {}, texto), h("p", { class: "fato-origem" }, h("span", { class: "selo", "data-confianca": "editorial" }, "Recomendação do guia")));
  return h("article", {},
    h("p", { class: "voltar" }, h("a", { href: "#/plataformas" }, "Plataformas")),
    cabecalho(p.nome, p.descricao),
    h("div", { class: "acoes" }, linkExterno(p.url, ["Abrir site oficial", icone("externo")], "botao principal"), botaoComparar(p), botaoFavorita(p)),
    avisoDeLink(p),
    h("dl", { class: "ficha" },
      linha("Categoria", h("p", {}, `${p.categorias.map((c) => CATEGORIAS[c]).join(", ")}${p.adicional ? " (incluída após pesquisa do guia)" : ""}`)),
      linha("Especialidades", mostrarFato(p.especialidadesDetalhe)),
      linha("Perfil recomendado", editorial(p.perfil)),
      linha("Nível de experiência", editorial(p.niveis.map((n) => NIVEIS[n]).join(", "))),
      linha("Idiomas", mostrarFato(p.idiomasDetalhe)),
      linha("Contratação", mostrarFato(p.contratacao)),
      linha("Remuneração", mostrarFato(p.remuneracao)),
      linha("Processo seletivo", mostrarFato(p.selecao)),
      linha("Taxas e comissões", mostrarFato(p.taxas)),
      linha("Remoto ou presencial", mostrarFato(p.atuacaoDetalhe)),
      linha("Brasileiros são aceitos?", mostrarFato(p.elegibilidadeBrasil)),
      linha("Última verificação", h("p", {}, h("time", { datetime: p.verificadoEm }, dataCurta(p.verificadoEm))))),
    h("div", { class: "duas-colunas" },
      h("section", {}, h("h2", {}, "Vantagens"), lista(p.vantagens)),
      h("section", {}, h("h2", {}, "Limitações"), lista(p.limitacoes))),
    h("p", { class: "nota" }, "Regras e taxas mudam sem aviso. Leia os termos da plataforma antes de aceitar um trabalho."));
}
