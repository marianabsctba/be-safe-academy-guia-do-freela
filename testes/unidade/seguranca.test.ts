import { beforeEach, describe, expect, it } from "vitest";
import { avaliarSinais } from "../../src/dados/seguranca";
import { apagarTudo, ConjuntoSalvo, gravar, ler, listaDeTextos, mapaDeTextos, PREFIXO } from "../../src/nucleo/armazenamento";
import { h, linkExterno } from "../../src/nucleo/dom";
import { limparTexto, nomeDeArquivo, temRastreio, urlSegura } from "../../src/nucleo/seguranca";

describe("proteção contra XSS", () => {
  it("texto digitado nunca vira marcação", () => {
    const ataque = `<img src=x onerror="alert(1)"><script>alert(2)</script>`;
    const p = h("p", {}, ataque);
    expect(p.children).toHaveLength(0);
    expect(p.textContent).toBe(ataque);
  });

  it("recusa atributos que executam código", () => {
    expect(() => h("p", { onclick: "alert(1)" })).toThrow();
    expect(() => h("p", { style: "color:red" })).toThrow();
    expect(() => h("p", { innerHTML: "<b>x</b>" })).toThrow();
  });

  it("só aceita HTTPS e rotas internas", () => {
    for (const ruim of ["javascript:alert(1)", " JaVaScRiPt:alert(1)", "java\nscript:alert(1)", "data:text/html,x", "http://exemplo.com", "//exemplo.com", "https://a:b@exemplo.com", "#/\"onx"])
      expect(urlSegura(ruim)).toBe("#/");
    expect(urlSegura("https://exemplo.com/a?b=1")).toBe("https://exemplo.com/a?b=1");
    expect(urlSegura("#/servico/wazuh")).toBe("#/servico/wazuh");
  });

  it("link externo sai com noopener e noreferrer", () => {
    const link = linkExterno("https://exemplo.com/", "Site");
    expect(link.rel).toBe("noopener noreferrer");
    expect(link.target).toBe("_blank");
  });

  it("tira caracteres de controle e de inversão", () => {
    expect(limparTexto("a\u0000b\u202ec\r\nd")).toBe("abc\nd");
    expect(limparTexto({})).toBe("");
    expect(limparTexto("x".repeat(50), 10)).toHaveLength(10);
  });

  it("gera nome de arquivo seguro", () => {
    expect(nomeDeArquivo("Proposta: Ação & Cia/../x")).toBe("proposta-acao-cia-x");
    expect(nomeDeArquivo("../..")).toBe("documento");
  });

  it("reconhece parâmetros de rastreio", () => {
    expect(temRastreio("https://a.com/?utm_source=x")).toBe(true);
    expect(temRastreio("https://a.com/?ref=x")).toBe(true);
    expect(temRastreio("https://a.com/?skills=penetration-testing")).toBe(false);
  });
});

describe("armazenamento local", () => {
  beforeEach(() => localStorage.clear());

  it("guarda e recupera entre visitas", () => {
    const antes = new ConjuntoSalvo("teste");
    antes.alternar("a");
    antes.alternar("b");
    antes.alternar("a");
    expect(new ConjuntoSalvo("teste").lista()).toEqual(["b"]);
  });

  it("ignora dado corrompido ou de outro formato", () => {
    localStorage.setItem(`${PREFIXO}x`, "{quebrado");
    expect(ler("x", ["padrão"], listaDeTextos)).toEqual(["padrão"]);
    gravar("x", { a: 1, b: "ok" });
    expect(ler("x", ["padrão"], listaDeTextos)).toEqual(["padrão"]);
    expect(ler("x", {}, mapaDeTextos)).toEqual({ b: "ok" });
  });

  it("apaga só o que é do guia", () => {
    gravar("x", 1);
    localStorage.setItem("de-outro-site", "fica");
    apagarTudo();
    expect(Object.keys(localStorage)).toEqual(["de-outro-site"]);
  });
});

describe("avaliação do pedido", () => {
  it("um sinal eliminatório já basta", () => {
    expect(avaliarSinais([])).toBe("sem-sinais");
    expect(avaliarSinais(["pressa"])).toBe("cautela");
    expect(avaliarSinais(["pressa", "valor", "identidade"])).toBe("recuse");
    expect(avaliarSinais(["sem-autorizacao"])).toBe("recuse");
  });
});
