import { describe, expect, it } from "vitest";
import { FAQ } from "../../src/dados/faq";
import { GLOSSARIO } from "../../src/dados/glossario";
import { MODELOS } from "../../src/dados/modelos";
import { OPORTUNIDADES } from "../../src/dados/oportunidades";
import { BUSCAS_PRONTAS, PLATAFORMAS } from "../../src/dados/plataformas";
import { ESPECIALIDADES, MODALIDADES, NIVEIS } from "../../src/dados/rotulos";
import { SINAIS, TEMAS } from "../../src/dados/seguranca";
import { SERVICOS } from "../../src/dados/servicos";
import type { Fato, Plataforma } from "../../src/dados/tipos";
import { TRILHA } from "../../src/dados/trilha";
import { buscar } from "../../src/nucleo/busca";
import { FILTRO_VAZIO, filtrarPlataformas, filtrarServicos } from "../../src/nucleo/filtros";
import { lerRota } from "../../src/nucleo/rota";
import { temRastreio, urlSegura } from "../../src/nucleo/seguranca";

const PEDIDAS = `https://www.workana.com/pt/jobs https://www.99freelas.com.br/projects https://codefreela.com.br/ https://www.vintepila.com.br/
https://www.getninjas.com.br/ https://tecnico.findup.com.br/ https://freelahunter.com.br/ https://www.upwork.com/ https://www.freelancer.com/jobs/
https://www.fiverr.com/ https://www.peopleperhour.com/ https://www.toptal.com/talent/apply https://arc.dev/ https://www.usebraintrust.com/ https://gun.io/
https://contra.com/ https://www.cobalt.io/life/become-a-pentester https://www.synack.com/red-team/ https://h1.community/pentest-community-application-form/
https://www.bugcrowd.com/hackers/ https://www.intigriti.com/ https://www.bugpay.com.br/ https://www.hackerone.com/hackers https://yeswehack.com/auth/register
https://hackenproof.com/programs/ https://hacker.dev.br/`.split(/\s+/);

const fatos = (p: Plataforma): Fato[] => [p.especialidadesDetalhe, p.idiomasDetalhe, p.contratacao, p.remuneracao, p.selecao, p.taxas, p.atuacaoDetalhe, p.elegibilidadeBrasil];
const semRepetir = (ids: string[]) => expect(new Set(ids).size).toBe(ids.length);
const nenhumaFavorita = () => false;

describe("plataformas", () => {
  it("inclui todas as pedidas, com o endereço exato", () => {
    const urls = PLATAFORMAS.map((p) => p.url);
    for (const url of PEDIDAS) expect(urls).toContain(url);
    expect(BUSCAS_PRONTAS).toHaveLength(3);
    semRepetir(PLATAFORMAS.map((p) => p.id));
  });

  it("Bugcrowd e Intigriti aparecem em pentest e em bug bounty", () => {
    for (const id of ["bugcrowd", "intigriti"]) expect(PLATAFORMAS.find((p) => p.id === id)!.categorias).toEqual(["pentest", "bounty"]);
  });

  it("nenhum link tem rastreio, afiliado ou endereço inseguro", () => {
    const urls = [...PLATAFORMAS.map((p) => p.url), ...PLATAFORMAS.flatMap(fatos).flatMap((f) => f.fonte ?? []), ...BUSCAS_PRONTAS.map((b) => b.url), ...OPORTUNIDADES.map((o) => o.url)];
    for (const url of urls) {
      expect(urlSegura(url), url).toBe(url);
      expect(temRastreio(url), url).toBe(false);
      expect(url).not.toMatch(/chatgpt|openai/i);
    }
  });

  it("o que é verificado tem fonte; o que não é, não finge ter", () => {
    for (const p of PLATAFORMAS)
      for (const f of fatos(p)) {
        expect(f.texto.length, p.id).toBeGreaterThan(5);
        if (f.confianca === "nao-verificado") expect(f.fonte, p.id).toBeUndefined();
        else expect(f.fonte, `${p.id}: ${f.texto}`).toMatch(/^https:/);
      }
  });

  it("toda ficha está completa", () => {
    for (const p of PLATAFORMAS) {
      for (const campo of [p.niveis, p.idiomas, p.modalidades, p.atuacao, p.vantagens, p.limitacoes, p.especialidades]) expect(campo.length, p.id).toBeGreaterThan(0);
      expect(p.verificadoEm, p.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

describe("serviços", () => {
  it("traz os 74 serviços pedidos, por especialidade", () => {
    const quantos = Object.fromEntries(Object.keys(ESPECIALIDADES).map((e) => [e, SERVICOS.filter((s) => s.especialidade === e).length]));
    expect(quantos).toEqual({ redes: 10, suporte: 10, blue: 11, red: 8, cloud: 10, grc: 9, dev: 9, dfir: 7 });
    semRepetir(SERVICOS.map((s) => s.id));
  });

  it("todo serviço explica os nove pontos", () => {
    for (const s of SERVICOS) {
      for (const texto of [s.oQueE, s.limites, s.riscos, s.portfolio]) expect(texto.length, s.id).toBeGreaterThan(25);
      for (const itens of [s.preRequisitos, s.ferramentas, s.demandas, s.entregaveis]) expect(itens.length, s.id).toBeGreaterThanOrEqual(2);
      expect(Object.keys(NIVEIS)).toContain(s.nivel);
    }
  });
});

describe("demais conteúdos", () => {
  it("oportunidades seguem o formato documentado", () => {
    expect(OPORTUNIDADES.length).toBeGreaterThanOrEqual(4);
    semRepetir(OPORTUNIDADES.map((o) => o.id));
    for (const o of OPORTUNIDADES) {
      expect(o.encontradaEm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(["confirmado", "bloqueado"]).toContain(o.link);
      for (const e of o.especialidades) expect(Object.keys(ESPECIALIDADES)).toContain(e);
      for (const campo of [o.titulo, o.plataforma, o.remuneracao]) expect(campo).toBeTruthy();
    }
  });

  it("tem 15 etapas, 12 modelos e 18 temas de segurança", () => {
    expect(TRILHA).toHaveLength(15);
    expect(MODELOS).toHaveLength(12);
    expect(TEMAS).toHaveLength(18);
    for (const lista of [TRILHA, MODELOS, TEMAS, SINAIS]) semRepetir(lista.map((i) => i.id));
    semRepetir(GLOSSARIO.map((g) => g.termo));
    expect(FAQ.length).toBeGreaterThan(9);
  });

  it("nenhum atalho interno leva a lugar inexistente", () => {
    for (const { href } of TRILHA.flatMap((e) => e.atalhos)) {
      const { pagina, id } = lerRota(href);
      if (pagina === "servico") expect(SERVICOS.some((s) => s.id === id), href).toBe(true);
      if (pagina === "modelo") expect(MODELOS.some((m) => m.id === id), href).toBe(true);
    }
  });
});

describe("filtros e busca", () => {
  it("combina filtros", () => {
    const r = filtrarPlataformas(PLATAFORMAS, { ...FILTRO_VAZIO, pais: "Brasil", modalidade: "recompensa", idioma: "pt" }, nenhumaFavorita);
    expect(r.map((p) => p.id).sort()).toEqual(["bughunt", "bugpay", "hackerdev"]);
    expect(filtrarPlataformas(PLATAFORMAS, FILTRO_VAZIO, nenhumaFavorita)).toHaveLength(PLATAFORMAS.length);
    expect(filtrarPlataformas(PLATAFORMAS, { ...FILTRO_VAZIO, soFavoritas: true }, (id) => id === "arc").map((p) => p.id)).toEqual(["arc"]);
  });

  it("cada modalidade tem ao menos uma plataforma", () => {
    for (const m of Object.keys(MODALIDADES)) expect(PLATAFORMAS.some((p) => p.modalidades.includes(m as never)), m).toBe(true);
  });

  it("ignora acentos e maiúsculas", () => {
    expect(filtrarServicos(SERVICOS, { texto: "INTEGRACOES", especialidade: "", nivel: "" }).map((s) => s.id)).toContain("integracoes-api");
    expect(buscar("gestao de vulnerabilidades")[0]!.titulo).toBe("Gestão de vulnerabilidades");
    expect(buscar("wazuh")[0]!.titulo).toBe("Wazuh");
    expect(buscar("   ")).toEqual([]);
    expect(buscar("<script>")).toEqual([]);
  });

  it("lê rotas, inclusive malformadas", () => {
    expect(lerRota("").pagina).toBe("inicio");
    expect(lerRota("#/servico/wazuh").id).toBe("wazuh");
    expect(lerRota("#/busca?q=a%20b").consulta.get("q")).toBe("a b");
    expect(lerRota("#/servico/%E0%A4%A").id).toBe("");
  });
});
